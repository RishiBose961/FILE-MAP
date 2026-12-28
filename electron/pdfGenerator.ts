import { app, BrowserWindow } from 'electron';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import type {
  BackupData,
  BackupPdfOptions,
  BackupReportFileEntry,
  OfficeFile,
  OfficeLocation,
  PdfExportOptions,
  PdfLabelItem,
  PdfLabelPerPage,
  PdfLabelsOptions,
} from '../src/types';
import { buildBackupReportPlan } from '../src/utils/backupPdfHelper';
import { formatBytes } from '../src/utils/fileMapHelpers';
import {
  buildPdfDirectoryPlan,
  LOCATION_TYPE_LABEL,
  type PdfDirectoryPlan,
  type PdfLocationBlock,
} from '../src/utils/pdfTreeHelper';

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getIndexLetter(text: string): string {
  const trimmed = (text || '').trim();
  if (!trimmed) return '#';
  const ch = trimmed[0].toUpperCase();
  return /^[A-Z]$/.test(ch) ? ch : '#';
}

function statusStampHtml(file: OfficeFile): string {
  if (file.status === 'checked_out') {
    const who = file.checkedOutTo ? `<div class="out-who">${escapeHtml(file.checkedOutTo)}</div>` : '';
    return `<span class="stamp stamp-out">OUT</span>${who}`;
  }
  if (file.status === 'archived') {
    return `<span class="stamp stamp-arch">ARCH</span>`;
  }
  return `<span class="stamp stamp-in">IN</span>`;
}

function renderFilesTable(
  files: OfficeFile[],
  options: PdfExportOptions,
  showShelfColumn = false,
  shelfLabel = ''
): string {
  if (files.length === 0) {
    return `<div class="empty-note">No files stored in this location.</div>`;
  }

  const useLetterHeaders =
    options.groupByLetter !== false && options.sortBy === 'title';

  let rowsHtml = '';
  if (useLetterHeaders) {
    const countsByLetter = new Map<string, number>();
    for (const f of files) {
      const letter = getIndexLetter(f.title);
      countsByLetter.set(letter, (countsByLetter.get(letter) ?? 0) + 1);
    }

    let currentLetter = '';
    files.forEach((f, idx) => {
      const letter = getIndexLetter(f.title);
      if (letter !== currentLetter) {
        currentLetter = letter;
        const cnt = countsByLetter.get(letter) ?? 0;
        const colSpan = showShelfColumn ? 5 : 4;
        rowsHtml += `
          <tr class="letter-row">
            <td colspan="${colSpan}">
              <span class="letter-badge">${escapeHtml(letter)}</span>
              <span class="letter-meta">${cnt} ${cnt === 1 ? 'file' : 'files'}</span>
            </td>
          </tr>`;
      }

      const details = [
        f.category && f.category !== 'General' ? f.category : '',
        f.positionDetail,
      ]
        .filter(Boolean)
        .join(' • ');

      rowsHtml += `
        <tr>
          <td class="col-num">${idx + 1}</td>
          <td class="col-title">
            <div class="file-title">${escapeHtml(f.title || 'Untitled File')}</div>
            ${!showShelfColumn && details ? `<div class="file-sub">${escapeHtml(details)}</div>` : ''}
          </td>
          <td class="col-code">${escapeHtml(f.fileCode || '—')}</td>
          ${
            showShelfColumn
              ? `<td class="col-pos">${escapeHtml([shelfLabel, details].filter(Boolean).join(' — ') || '—')}</td>`
              : ''
          }
          <td class="col-status">${statusStampHtml(f)}</td>
        </tr>`;
    });
  } else {
    files.forEach((f, idx) => {
      const details = [
        f.category && f.category !== 'General' ? f.category : '',
        f.positionDetail,
      ]
        .filter(Boolean)
        .join(' • ');

      rowsHtml += `
        <tr>
          <td class="col-num">${idx + 1}</td>
          <td class="col-title">
            <div class="file-title">${escapeHtml(f.title || 'Untitled File')}</div>
            ${!showShelfColumn && details ? `<div class="file-sub">${escapeHtml(details)}</div>` : ''}
          </td>
          <td class="col-code">${escapeHtml(f.fileCode || '—')}</td>
          ${
            showShelfColumn
              ? `<td class="col-pos">${escapeHtml([shelfLabel, details].filter(Boolean).join(' — ') || '—')}</td>`
              : ''
          }
          <td class="col-status">${statusStampHtml(f)}</td>
        </tr>`;
    });
  }

  return `
    <table>
      <thead>
        <tr>
          <th class="col-num">#</th>
          <th class="col-title">File Name</th>
          <th class="col-code">File No.</th>
          ${showShelfColumn ? '<th class="col-pos">Shelf / Position</th>' : ''}
          <th class="col-status">Status</th>
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>`;
}

function renderDoorPlacard(params: {
  eyebrow: string;
  mainTitle: string;
  code?: string;
  notes?: string;
  totalFiles: number;
  sortLabel: string;
  printedDate: string;
  sectionCount?: number;
}): string {
  const { eyebrow, mainTitle, code, notes, totalFiles, sortLabel, printedDate, sectionCount } =
    params;

  return `
    <div class="door-placard">
      <div class="placard-main">
        <div class="placard-left">
          <div class="placard-eyebrow">${escapeHtml(eyebrow)}</div>
          <div class="placard-title-row">
            <h1>${escapeHtml(mainTitle)}</h1>
            ${code ? `<span class="placard-code">${escapeHtml(code)}</span>` : ''}
          </div>
          ${notes ? `<div class="placard-notes">${escapeHtml(notes)}</div>` : ''}
        </div>
        <div class="placard-count-box">
          <div class="count-num">${totalFiles}</div>
          <div class="count-lbl">${totalFiles === 1 ? 'FILE' : 'FILES'}</div>
        </div>
      </div>
      <div class="placard-meta">
        <span>Sorted: <strong>${escapeHtml(sortLabel)}</strong></span>
        ${
          typeof sectionCount === 'number' && sectionCount > 1
            ? `<span>Sections: <strong>${sectionCount}</strong></span>`
            : ''
        }
        <span>Printed: <strong>${escapeHtml(printedDate)}</strong></span>
      </div>
    </div>`;
}

function groupBlocksByTopCupboard(blocks: PdfLocationBlock[]): {
  topName: string;
  topBlock: PdfLocationBlock | null;
  blocks: PdfLocationBlock[];
  totalFiles: number;
}[] {
  const groups: {
    topName: string;
    topBlock: PdfLocationBlock | null;
    blocks: PdfLocationBlock[];
    totalFiles: number;
  }[] = [];
  const byTopName = new Map<string, number>();

  for (const b of blocks) {
    if (b.isRoomDirect) {
      groups.push({
        topName: '__room_direct__',
        topBlock: b,
        blocks: [b],
        totalFiles: b.files.length,
      });
      continue;
    }
    const topName = b.relativePath.split(' › ')[0] || b.location.name;
    const existingIdx = byTopName.get(topName);
    if (existingIdx !== undefined) {
      groups[existingIdx].blocks.push(b);
      groups[existingIdx].totalFiles += b.files.length;
    } else {
      byTopName.set(topName, groups.length);
      groups.push({
        topName,
        topBlock: b.relativePath === topName ? b : null,
        blocks: [b],
        totalFiles: b.files.length,
      });
    }
  }

  return groups;
}

export function buildPdfHtml(plan: PdfDirectoryPlan, options: PdfExportOptions): string {
  const printedDate = new Date().toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  const sortLabel =
    options.sortBy === 'fileCode' ? 'File No. (A–Z)' : 'File Name (A–Z)';

  const isSingleCupboard = options.scope === 'location';
  const splitByCupboard = Boolean(options.pageBreakPerCupboard) && !isSingleCupboard;

  let bodyHtml = '';

  if (isSingleCupboard && plan.sections.length === 1) {
    // Dedicated Cupboard Door Sheet (ready to print & paste straight onto the cupboard!)
    const section = plan.sections[0];
    const roomEyebrow = section.room.code
      ? `${section.room.name.toUpperCase()}  •  ${section.room.code.toUpperCase()}`
      : section.room.name.toUpperCase();
    const firstBlock = section.blocks[0];
    const cupboardTitle = plan.title.includes(' › ')
      ? plan.title.split(' › ').slice(1).join(' › ')
      : plan.title.replace(/ — File Directory$/, '');

    const placard = renderDoorPlacard({
      eyebrow: roomEyebrow,
      mainTitle: cupboardTitle,
      code: firstBlock?.location.code || undefined,
      notes: firstBlock?.location.notes || undefined,
      totalFiles: section.totalFiles,
      sortLabel,
      printedDate,
      sectionCount: section.blocks.length,
    });

    const blocksHtml =
      section.blocks.length === 0
        ? `<div class="empty-page">No files stored in this cupboard / place yet.</div>`
        : section.blocks
            .map((block, bIdx) => {
              const showShelfHeading = section.blocks.length > 1 || bIdx > 0;
              const typeLabel =
                LOCATION_TYPE_LABEL[block.location.type] ?? block.location.type;
              const codeChip = block.location.code
                ? `<span class="shelf-code">${escapeHtml(block.location.code)}</span>`
                : '';

              return `
                <div class="shelf-block">
                  ${
                    showShelfHeading
                      ? `<div class="shelf-header">
                           <div class="shelf-header-left">
                             <span class="shelf-name">${escapeHtml(block.relativePath)}</span>
                             ${codeChip}
                             <span class="shelf-type">${escapeHtml(typeLabel)}</span>
                           </div>
                           <span class="shelf-count">${block.files.length} ${block.files.length === 1 ? 'FILE' : 'FILES'}</span>
                         </div>`
                      : ''
                  }
                  ${renderFilesTable(block.files, options, false)}
                </div>`;
            })
            .join('');

    bodyHtml = `<section class="sheet">${placard}${blocksHtml}</section>`;
  } else if (splitByCupboard) {
    // Print ONE cupboard per A4 page so every sheet can be pasted directly on its matching cupboard door!
    let sheetCount = 0;

    for (const section of plan.sections) {
      const roomEyebrow = section.room.code
        ? `${section.room.name.toUpperCase()}  •  ${section.room.code.toUpperCase()}`
        : section.room.name.toUpperCase();

      const groups = groupBlocksByTopCupboard(section.blocks);
      if (groups.length === 0) {
        const breakCls = sheetCount > 0 ? ' page-break' : '';
        sheetCount += 1;
        bodyHtml += `
          <section class="sheet${breakCls}">
            ${renderDoorPlacard({
              eyebrow: 'FILEMAP ROOM DIRECTORY',
              mainTitle: section.room.name,
              code: section.room.code || undefined,
              notes: section.room.notes || undefined,
              totalFiles: 0,
              sortLabel,
              printedDate,
            })}
            <div class="empty-page">No files stored in this room.</div>
          </section>`;
        continue;
      }

      for (const grp of groups) {
        const breakCls = sheetCount > 0 ? ' page-break' : '';
        sheetCount += 1;
        const isRoomDirect = grp.topName === '__room_direct__';
        const mainTitle = isRoomDirect ? `${section.room.name} (General)` : grp.topName;

        const placard = renderDoorPlacard({
          eyebrow: roomEyebrow,
          mainTitle,
          code: grp.topBlock?.location.code || undefined,
          notes: grp.topBlock?.location.notes || section.room.notes || undefined,
          totalFiles: grp.totalFiles,
          sortLabel,
          printedDate,
          sectionCount: grp.blocks.length,
        });

        const innerHtml = grp.blocks
          .map((block) => {
            const showShelfHeading = grp.blocks.length > 1;
            const typeLabel =
              LOCATION_TYPE_LABEL[block.location.type] ?? block.location.type;
            const codeChip = block.location.code
              ? `<span class="shelf-code">${escapeHtml(block.location.code)}</span>`
              : '';
            const shelfLabel =
              block.relativePath.includes(' › ')
                ? block.relativePath.split(' › ').slice(1).join(' › ')
                : block.relativePath;

            return `
              <div class="shelf-block">
                ${
                  showShelfHeading
                    ? `<div class="shelf-header">
                         <div class="shelf-header-left">
                           <span class="shelf-name">${escapeHtml(shelfLabel)}</span>
                           ${codeChip}
                           <span class="shelf-type">${escapeHtml(typeLabel)}</span>
                         </div>
                         <span class="shelf-count">${block.files.length} ${block.files.length === 1 ? 'FILE' : 'FILES'}</span>
                       </div>`
                    : ''
                }
                ${renderFilesTable(block.files, options, false)}
              </div>`;
          })
          .join('');

        bodyHtml += `<section class="sheet${breakCls}">${placard}${innerHtml}</section>`;
      }
    }

    if (plan.unassignedFiles.length > 0) {
      const breakCls = sheetCount > 0 ? ' page-break' : '';
      bodyHtml += `
        <section class="sheet${breakCls}">
          ${renderDoorPlacard({
            eyebrow: 'FILEMAP  •  NOT YET PLACED',
            mainTitle: 'Unassigned Files',
            totalFiles: plan.unassignedFiles.length,
            sortLabel,
            printedDate,
          })}
          <div class="shelf-block">
            ${renderFilesTable(plan.unassignedFiles, options, false)}
          </div>
        </section>`;
    }
  } else {
    // Whole Office or Single Room continuous printable ledger
    const topPlacard =
      options.scope === 'room' && plan.sections.length === 1
        ? renderDoorPlacard({
            eyebrow: 'FILEMAP ROOM DIRECTORY',
            mainTitle: plan.sections[0].room.name,
            code: plan.sections[0].room.code || undefined,
            notes: plan.sections[0].room.notes || undefined,
            totalFiles: plan.sections[0].totalFiles,
            sortLabel,
            printedDate,
            sectionCount: plan.sections[0].blocks.length,
          })
        : renderDoorPlacard({
            eyebrow: 'FILEMAP  •  OFFICE MASTER FILE INDEX',
            mainTitle: 'All Rooms & Cupboards',
            totalFiles: plan.totalFiles,
            sortLabel,
            printedDate,
            sectionCount: plan.totalRooms,
          });

    const sectionsHtml = plan.sections
      .map((section, sectionIdx) => {
        const breakCls =
          options.pageBreakPerRoom && sectionIdx > 0 ? ' page-break' : '';
        const roomCode = section.room.code
          ? `<span class="room-code">${escapeHtml(section.room.code)}</span>`
          : '';
        const showRoomBanner = !(options.scope === 'room' && plan.sections.length === 1);

        const blocksHtml =
          section.blocks.length === 0
            ? `<div class="empty-note">No files stored in this room.</div>`
            : section.blocks
                .map((block) => {
                  const heading = block.isRoomDirect
                    ? `Directly in ${section.room.name}`
                    : block.relativePath;
                  const typeLabel =
                    LOCATION_TYPE_LABEL[block.location.type] ?? block.location.type;
                  const codeChip = block.location.code
                    ? `<span class="shelf-code">${escapeHtml(block.location.code)}</span>`
                    : '';

                  return `
                    <div class="shelf-block">
                      <div class="shelf-header">
                        <div class="shelf-header-left">
                          <span class="shelf-name">${escapeHtml(heading)}</span>
                          ${codeChip}
                          <span class="shelf-type">${escapeHtml(typeLabel)}</span>
                        </div>
                        <span class="shelf-count">${block.files.length} ${block.files.length === 1 ? 'FILE' : 'FILES'}</span>
                      </div>
                      ${renderFilesTable(block.files, options, false)}
                    </div>`;
                })
                .join('');

        return `
          <section class="room-section${breakCls}">
            ${
              showRoomBanner
                ? `<div class="room-banner">
                     <div class="room-banner-left">
                       <h2>${escapeHtml(section.room.name)} ${roomCode}</h2>
                       ${section.room.notes ? `<div class="room-notes">${escapeHtml(section.room.notes)}</div>` : ''}
                     </div>
                     <span class="room-count">${section.totalFiles} ${section.totalFiles === 1 ? 'FILE' : 'FILES'}</span>
                   </div>`
                : ''
            }
            ${blocksHtml}
          </section>`;
      })
      .join('');

    const unassignedHtml =
      plan.unassignedFiles.length > 0
        ? `
          <section class="room-section${options.pageBreakPerRoom && plan.sections.length > 0 ? ' page-break' : ''}">
            <div class="room-banner room-banner-muted">
              <div class="room-banner-left">
                <h2>Unassigned Files (Not Placed)</h2>
              </div>
              <span class="room-count">${plan.unassignedFiles.length} ${plan.unassignedFiles.length === 1 ? 'FILE' : 'FILES'}</span>
            </div>
            <div class="shelf-block">
              ${renderFilesTable(plan.unassignedFiles, options, false)}
            </div>
          </section>`
        : '';

    bodyHtml = `${topPlacard}${sectionsHtml}${unassignedHtml}`;
  }

  if (!bodyHtml.trim()) {
    bodyHtml = `<div class="empty-page">No files match the selected export filter.</div>`;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(plan.title)}</title>
  <style>
    @page {
      size: A4;
      margin: 10mm 10mm 14mm 10mm;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
      color: #0f172a;
      background: #ffffff;
      font-size: 9.5pt;
      line-height: 1.3;
    }
    .page-break {
      page-break-before: always;
      break-before: page;
    }

    /* High-contrast printable Door Placard header (ideal for pasting on cupboards) */
    .door-placard {
      border: 2pt solid #0f172a;
      border-radius: 6px;
      margin-bottom: 12px;
      overflow: hidden;
      break-inside: avoid;
      page-break-inside: avoid;
      break-after: avoid;
      page-break-after: avoid;
    }
    .placard-main {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 14px;
      padding: 12px 14px;
      background: #ffffff;
    }
    .placard-left {
      min-width: 0;
      flex: 1;
    }
    .placard-eyebrow {
      font-size: 8pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      color: #334155;
      text-transform: uppercase;
      margin-bottom: 3px;
    }
    .placard-title-row {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
    }
    .placard-title-row h1 {
      margin: 0;
      font-size: 19pt;
      font-weight: 900;
      color: #0f172a;
      letter-spacing: -0.02em;
      line-height: 1.1;
    }
    .placard-code {
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 10pt;
      font-weight: 800;
      color: #0f172a;
      border: 1.5pt solid #0f172a;
      border-radius: 4px;
      padding: 2px 8px;
      background: #f1f5f9;
      white-space: nowrap;
    }
    .placard-notes {
      margin-top: 4px;
      font-size: 8.5pt;
      color: #334155;
    }
    .placard-count-box {
      border: 1.5pt solid #0f172a;
      border-radius: 6px;
      padding: 6px 14px;
      text-align: center;
      background: #f8fafc;
      flex-shrink: 0;
      min-width: 68px;
    }
    .count-num {
      font-size: 18pt;
      font-weight: 900;
      line-height: 1;
      color: #0f172a;
    }
    .count-lbl {
      font-size: 7pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      color: #334155;
      margin-top: 2px;
    }
    .placard-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 18px;
      border-top: 1pt solid #0f172a;
      background: #f1f5f9;
      padding: 5px 14px;
      font-size: 8pt;
      color: #1e293b;
    }

    /* Room Banner (when multiple rooms on one sheet) */
    .room-section {
      margin-bottom: 14px;
    }
    .room-banner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      background: #0f172a;
      color: #ffffff;
      border-radius: 4px;
      padding: 7px 12px;
      margin-bottom: 8px;
      break-after: avoid;
      page-break-after: avoid;
    }
    .room-banner-muted {
      background: #475569;
    }
    .room-banner h2 {
      margin: 0;
      font-size: 12pt;
      font-weight: 800;
      letter-spacing: 0.01em;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .room-code {
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 8pt;
      font-weight: 700;
      color: #0f172a;
      background: #ffffff;
      border-radius: 3px;
      padding: 1px 6px;
    }
    .room-notes {
      font-size: 8pt;
      color: #e2e8f0;
      margin-top: 2px;
    }
    .room-count {
      font-size: 8pt;
      font-weight: 800;
      letter-spacing: 0.06em;
      border: 1pt solid #ffffff;
      border-radius: 4px;
      padding: 2px 8px;
      white-space: nowrap;
    }

    /* Shelf / Cupboard Section */
    .shelf-block {
      margin-bottom: 10px;
      border: 1pt solid #64748b;
      border-radius: 4px;
      overflow: hidden;
    }
    .shelf-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      background: #e2e8f0;
      border-bottom: 1pt solid #64748b;
      padding: 5px 10px;
      break-after: avoid;
      page-break-after: avoid;
    }
    .shelf-header-left {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 6px;
    }
    .shelf-name {
      font-size: 10pt;
      font-weight: 800;
      color: #0f172a;
    }
    .shelf-code {
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 7.5pt;
      font-weight: 700;
      color: #0f172a;
      background: #ffffff;
      border: 1px solid #475569;
      border-radius: 3px;
      padding: 0 5px;
    }
    .shelf-type {
      font-size: 7pt;
      font-weight: 700;
      color: #334155;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .shelf-count {
      font-size: 7.5pt;
      font-weight: 800;
      color: #0f172a;
      white-space: nowrap;
    }

    /* Crisp Grid Table for B&W & Color Printing */
    table {
      width: 100%;
      border-collapse: collapse;
    }
    thead {
      display: table-header-group;
    }
    tr {
      break-inside: avoid;
      page-break-inside: avoid;
    }
    th {
      text-align: left;
      font-size: 7.8pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #0f172a;
      background: #f1f5f9;
      border-bottom: 1.2pt solid #334155;
      border-right: 0.6pt solid #94a3b8;
      padding: 5px 8px;
    }
    th:last-child { border-right: none; }
    td {
      font-size: 9pt;
      padding: 5px 8px;
      border-bottom: 0.7pt solid #94a3b8;
      border-right: 0.6pt solid #cbd5e1;
      vertical-align: middle;
    }
    td:last-child { border-right: none; }
    tbody tr:last-child td {
      border-bottom: none;
    }

    /* Bold A–Z Letter Index Rows */
    tr.letter-row {
      break-after: avoid;
      page-break-after: avoid;
    }
    tr.letter-row td {
      background: #f8fafc;
      border-top: 1pt solid #334155;
      border-bottom: 1pt solid #475569;
      border-right: none;
      padding: 3.5px 8px;
    }
    .letter-badge {
      display: inline-block;
      min-width: 20px;
      text-align: center;
      font-size: 9.5pt;
      font-weight: 900;
      color: #ffffff;
      background: #0f172a;
      border-radius: 3px;
      padding: 1px 6px;
      margin-right: 6px;
    }
    .letter-meta {
      font-size: 7.5pt;
      font-weight: 700;
      color: #475569;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }

    .col-num {
      width: 34px;
      text-align: center;
      font-weight: 700;
      color: #334155;
    }
    .col-title { width: auto; }
    .col-code {
      width: 112px;
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 8.8pt;
      font-weight: 800;
      color: #0f172a;
      white-space: nowrap;
    }
    .col-pos { width: 135px; font-size: 8.2pt; color: #334155; }
    .col-status { width: 78px; text-align: center; }

    .file-title {
      font-weight: 700;
      color: #0f172a;
    }
    .file-sub {
      font-size: 7.6pt;
      color: #475569;
      margin-top: 1px;
    }

    /* Printer-friendly outlined Status Stamps */
    .stamp {
      display: inline-block;
      font-size: 7pt;
      font-weight: 800;
      letter-spacing: 0.06em;
      padding: 1px 6px;
      border-radius: 3px;
      border: 1pt solid #0f172a;
    }
    .stamp-in { color: #065f46; border-color: #065f46; background: #ecfdf5; }
    .stamp-out { color: #92400e; border-color: #92400e; background: #fffbeb; }
    .stamp-arch { color: #475569; border-color: #64748b; background: #f1f5f9; }
    .out-who {
      font-size: 6.8pt;
      color: #78350f;
      margin-top: 1px;
      word-break: break-word;
    }

    .empty-note {
      font-size: 8.5pt;
      color: #475569;
      font-style: italic;
      padding: 10px 12px;
    }
    .empty-page {
      text-align: center;
      color: #475569;
      border: 1pt dashed #64748b;
      border-radius: 6px;
      padding: 32px 16px;
      font-size: 9.5pt;
    }
  </style>
</head>
<body>
  ${bodyHtml}
</body>
</html>`;
}

export async function generateDirectoryPdf(
  locations: OfficeLocation[],
  files: OfficeFile[],
  options: PdfExportOptions,
  outputPath: string
): Promise<{ fileCount: number }> {
  const plan = buildPdfDirectoryPlan(locations, files, options);
  const html = buildPdfHtml(plan, options);

  const tmpDir = app.getPath('temp') || os.tmpdir();
  const tmpHtmlPath = path.join(
    tmpDir,
    `filemap-pdf-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}.html`
  );

  let printWin: BrowserWindow | null = null;
  try {
    await fs.writeFile(tmpHtmlPath, html, 'utf8');

    printWin = new BrowserWindow({
      show: false,
      width: 1024,
      height: 768,
      webPreferences: {
        sandbox: true,
        contextIsolation: true,
        javascript: false,
        partition: 'filemap-pdf-temp',
      },
    });

    await printWin.loadFile(tmpHtmlPath);

    const footerLeft = escapeHtml(plan.title);
    const printedDate = escapeHtml(
      new Date().toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    );
    const pdfBuffer = await printWin.webContents.printToPDF({
      printBackground: true,
      pageSize: 'A4',
      displayHeaderFooter: true,
      headerTemplate: '<div></div>',
      footerTemplate: `
        <div style="width:100%;font-size:7.5px;color:#334155;padding:0 10mm;display:flex;justify-content:space-between;align-items:center;border-top:0.5px solid #cbd5e1;padding-top:3px;font-family:-apple-system,Segoe UI,Arial,sans-serif;">
          <span><strong>${footerLeft}</strong></span>
          <span>Printed ${printedDate}</span>
          <span>Page <strong><span class="pageNumber"></span></strong> of <strong><span class="totalPages"></span></strong></span>
        </div>`,
    });

    await fs.writeFile(outputPath, pdfBuffer);
    return { fileCount: plan.totalFiles };
  } finally {
    if (printWin && !printWin.isDestroyed()) {
      printWin.destroy();
    }
    await fs.unlink(tmpHtmlPath).catch(() => {});
  }
}

function getLabelGrid(perPage: PdfLabelPerPage): {
  cols: number;
  rows: number;
  basePt: number;
  titlePt: number;
  subPt: number;
} {
  switch (perPage) {
    case 1:
      return { cols: 1, rows: 1, basePt: 290, titlePt: 34, subPt: 18 };
    case 2:
      return { cols: 1, rows: 2, basePt: 168, titlePt: 24, subPt: 13 };
    case 4:
      return { cols: 2, rows: 2, basePt: 120, titlePt: 17, subPt: 10.5 };
    case 8:
      return { cols: 2, rows: 4, basePt: 68, titlePt: 12.5, subPt: 8.5 };
    case 12:
      return { cols: 3, rows: 4, basePt: 54, titlePt: 10.5, subPt: 7.5 };
  }
}

function getScaledMainFontPt(text: string, basePt: number): number {
  const len = Math.max(1, text.trim().length);
  if (len === 1) return basePt;
  if (len === 2) return Math.round(basePt * 0.86);
  if (len === 3) return Math.round(basePt * 0.72);
  if (len <= 5) return Math.round(basePt * 0.56);
  if (len <= 8) return Math.round(basePt * 0.42);
  if (len <= 12) return Math.round(basePt * 0.31);
  return Math.max(16, Math.round(basePt * 0.24));
}

export function buildLabelsPdfHtml(options: PdfLabelsOptions): string {
  const grid = getLabelGrid(options.perPage);
  const perPage = grid.cols * grid.rows;
  const pages: PdfLabelItem[][] = [];
  for (let i = 0; i < options.labels.length; i += perPage) {
    pages.push(options.labels.slice(i, i + perPage));
  }

  const pagesHtml = pages
    .map((pageItems, pIdx) => {
      const cells: string[] = [];
      for (let i = 0; i < perPage; i += 1) {
        const item = pageItems[i];
        if (!item) {
          cells.push(`<div class="label-slot label-empty"></div>`);
          continue;
        }
        const mainText = (item.mainText || '').trim() || '—';
        const fontPt = getScaledMainFontPt(mainText, grid.basePt);
        const hasFooter = Boolean(item.title || item.subtitle);

        cells.push(`
          <div class="label-slot${options.showCutLines ? ' with-cut' : ''}">
            <div class="label-card">
              <div class="label-main">
                <span class="label-letter" style="font-size:${fontPt}pt;">${escapeHtml(mainText)}</span>
              </div>
              ${
                hasFooter
                  ? `<div class="label-footer">
                       ${item.title ? `<div class="label-title" style="font-size:${grid.titlePt}pt;">${escapeHtml(item.title)}</div>` : ''}
                       ${item.subtitle ? `<div class="label-sub" style="font-size:${grid.subPt}pt;">${escapeHtml(item.subtitle)}</div>` : ''}
                     </div>`
                  : ''
              }
            </div>
          </div>`);
      }

      const breakCls = pIdx > 0 ? ' page-break' : '';
      return `<div class="label-page${breakCls}" style="grid-template-columns:repeat(${grid.cols},1fr);grid-template-rows:repeat(${grid.rows},1fr);">${cells.join('')}</div>`;
    })
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(options.title || 'FileMap Labels')}</title>
  <style>
    @page {
      size: A4;
      margin: 0;
    }
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: #0f172a;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    }
    .label-page {
      width: 210mm;
      height: 297mm;
      padding: 8mm;
      display: grid;
      gap: ${options.showCutLines ? '4mm' : '6mm'};
      overflow: hidden;
    }
    .page-break {
      page-break-before: always;
      break-before: page;
    }
    .label-slot {
      display: flex;
      padding: ${options.showCutLines ? '2.5mm' : '0'};
      min-width: 0;
      min-height: 0;
    }
    .label-slot.with-cut {
      border: 1pt dashed #94a3b8;
      border-radius: 3mm;
    }
    .label-empty {
      border: none;
    }
    .label-card {
      flex: 1;
      display: flex;
      flex-direction: column;
      border: 3pt solid #0f172a;
      border-radius: 4mm;
      background: #ffffff;
      overflow: hidden;
      min-width: 0;
      min-height: 0;
    }
    .label-main {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 4mm;
      min-width: 0;
      min-height: 0;
      text-align: center;
    }
    .label-letter {
      font-weight: 900;
      line-height: 1;
      letter-spacing: -0.02em;
      color: #0f172a;
      word-break: break-word;
      max-width: 100%;
    }
    .label-footer {
      border-top: 2pt solid #0f172a;
      background: #f1f5f9;
      padding: 3.5mm 5mm;
      text-align: center;
      flex-shrink: 0;
    }
    .label-title {
      font-weight: 800;
      color: #0f172a;
      line-height: 1.15;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .label-sub {
      font-weight: 700;
      color: #334155;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      margin-top: 1mm;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  </style>
</head>
<body>
  ${pagesHtml}
</body>
</html>`;
}

export async function generateLabelsPdf(
  options: PdfLabelsOptions,
  outputPath: string
): Promise<{ labelCount: number }> {
  const html = buildLabelsPdfHtml(options);
  const tmpDir = app.getPath('temp') || os.tmpdir();
  const tmpHtmlPath = path.join(
    tmpDir,
    `filemap-labels-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}.html`
  );

  let printWin: BrowserWindow | null = null;
  try {
    await fs.writeFile(tmpHtmlPath, html, 'utf8');

    printWin = new BrowserWindow({
      show: false,
      width: 1024,
      height: 768,
      webPreferences: {
        sandbox: true,
        contextIsolation: true,
        javascript: false,
        partition: 'filemap-pdf-temp',
      },
    });

    await printWin.loadFile(tmpHtmlPath);

    const pdfBuffer = await printWin.webContents.printToPDF({
      printBackground: true,
      pageSize: 'A4',
      displayHeaderFooter: false,
      margins: { top: 0, bottom: 0, left: 0, right: 0 },
    });

    await fs.writeFile(outputPath, pdfBuffer);
    return { labelCount: options.labels.length };
  } finally {
    if (printWin && !printWin.isDestroyed()) {
      printWin.destroy();
    }
    await fs.unlink(tmpHtmlPath).catch(() => {});
  }
}

function formatDateTimeShort(iso: string | null): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString(undefined, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function renderBackupFilesTable(files: BackupReportFileEntry[]): string {
  if (files.length === 0) {
    return `<div class="empty-note">No files found for this selection.</div>`;
  }
  const rows = files
    .map((f, idx) => {
      const subDir = f.relativePath.includes('/')
        ? f.relativePath.slice(0, f.relativePath.lastIndexOf('/'))
        : '';
      return `
        <tr>
          <td class="col-num">${idx + 1}</td>
          <td class="col-title">
            <div class="file-title">${escapeHtml(f.fileName)}</div>
            ${subDir ? `<div class="file-sub">${escapeHtml(subDir)}</div>` : ''}
          </td>
          <td class="col-item">${escapeHtml(f.itemName)}</td>
          <td class="col-size">${escapeHtml(formatBytes(f.sizeBytes))}</td>
          <td class="col-date">${escapeHtml(formatDateTimeShort(f.modifiedAt))}</td>
        </tr>`;
    })
    .join('');

  return `
    <table>
      <thead>
        <tr>
          <th class="col-num">#</th>
          <th class="col-title">File Name</th>
          <th class="col-item">Backup Item</th>
          <th class="col-size">Size</th>
          <th class="col-date">Last Updated</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>`;
}

export function buildBackupReportPdfHtml(
  backup: BackupData,
  reportFiles: BackupReportFileEntry[],
  options: BackupPdfOptions
): string {
  const selectedItemName =
    options.itemId && options.itemId !== 'all'
      ? backup.items.find((i) => i.id === options.itemId)?.name
      : undefined;
  const plan = buildBackupReportPlan(reportFiles, options, selectedItemName);
  const printedDate = new Date().toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const relevantItems =
    options.itemId && options.itemId !== 'all'
      ? backup.items.filter((i) => i.id === options.itemId)
      : backup.items;

  const summaryTableHtml =
    options.includeSummaryTable && relevantItems.length > 0
      ? `
        <div class="section-block">
          <div class="section-banner section-banner-muted">
            <span>BACKUP ITEMS SUMMARY</span>
            <span class="banner-count">${relevantItems.length} ${relevantItems.length === 1 ? 'ITEM' : 'ITEMS'}</span>
          </div>
          <table>
            <thead>
              <tr>
                <th class="col-num">#</th>
                <th class="col-title">File / Folder</th>
                <th class="col-kind">Type</th>
                <th class="col-status">Status</th>
                <th class="col-date">Last Backup</th>
              </tr>
            </thead>
            <tbody>
              ${relevantItems
                .map((item, idx) => {
                  const statusBadge = item.backedUp
                    ? `<span class="stamp stamp-ok">BACKED UP</span>`
                    : item.lastError
                    ? `<span class="stamp stamp-fail">FAILED</span>`
                    : `<span class="stamp stamp-pend">PENDING</span>`;
                  return `
                    <tr>
                      <td class="col-num">${idx + 1}</td>
                      <td class="col-title">
                        <div class="file-title">${escapeHtml(item.name)}</div>
                        ${item.lastError ? `<div class="file-sub">${escapeHtml(item.lastError)}</div>` : ''}
                      </td>
                      <td class="col-kind">${escapeHtml(item.kind === 'folder' ? 'Folder' : 'File')}</td>
                      <td class="col-status">${statusBadge}</td>
                      <td class="col-date">${escapeHtml(formatDateTimeShort(item.lastBackedUpAt))}</td>
                    </tr>`;
                })
                .join('')}
            </tbody>
          </table>
        </div>`
      : '';

  let bodyContent = '';
  if (plan.totalFiles === 0) {
    bodyContent = `<div class="empty-page">No backup files match the selected month / filter.</div>`;
  } else if (options.groupBy === 'month') {
    bodyContent = plan.monthGroups
      .map(
        (grp) => `
          <div class="section-block">
            <div class="section-banner">
              <span>${escapeHtml(grp.label.toUpperCase())}</span>
              <span class="banner-count">${grp.files.length} ${grp.files.length === 1 ? 'FILE' : 'FILES'} • ${escapeHtml(formatBytes(grp.totalBytes))}</span>
            </div>
            ${renderBackupFilesTable(grp.files)}
          </div>`
      )
      .join('');
  } else {
    bodyContent = `
      <div class="section-block">
        <div class="section-banner">
          <span>FILES BY LAST UPDATED</span>
          <span class="banner-count">${plan.totalFiles} ${plan.totalFiles === 1 ? 'FILE' : 'FILES'} • ${escapeHtml(formatBytes(plan.totalBytes))}</span>
        </div>
        ${renderBackupFilesTable(plan.filteredFiles)}
      </div>`;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(plan.title)}</title>
  <style>
    @page {
      size: A4;
      margin: 10mm 10mm 14mm 10mm;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
      color: #0f172a;
      background: #ffffff;
      font-size: 9pt;
      line-height: 1.3;
    }
    .report-placard {
      border: 2pt solid #0f172a;
      border-radius: 6px;
      margin-bottom: 12px;
      overflow: hidden;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .placard-main {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 14px;
      padding: 12px 14px;
    }
    .placard-eyebrow {
      font-size: 7.5pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      color: #334155;
      text-transform: uppercase;
      margin-bottom: 3px;
    }
    .placard-main h1 {
      margin: 0;
      font-size: 17pt;
      font-weight: 900;
      color: #0f172a;
      letter-spacing: -0.02em;
    }
    .placard-sub {
      margin-top: 3px;
      font-size: 8.5pt;
      color: #334155;
    }
    .count-box {
      border: 1.5pt solid #0f172a;
      border-radius: 6px;
      padding: 6px 14px;
      text-align: center;
      background: #f8fafc;
      flex-shrink: 0;
      min-width: 72px;
    }
    .count-num {
      font-size: 17pt;
      font-weight: 900;
      line-height: 1;
    }
    .count-lbl {
      font-size: 6.8pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      color: #334155;
      margin-top: 2px;
    }
    .placard-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 18px;
      border-top: 1pt solid #0f172a;
      background: #f1f5f9;
      padding: 5px 14px;
      font-size: 8pt;
      color: #1e293b;
    }
    .section-block {
      margin-bottom: 12px;
      border: 1pt solid #64748b;
      border-radius: 4px;
      overflow: hidden;
    }
    .section-banner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      background: #0f172a;
      color: #ffffff;
      padding: 6px 10px;
      font-size: 9.5pt;
      font-weight: 800;
      letter-spacing: 0.04em;
      break-after: avoid;
      page-break-after: avoid;
    }
    .section-banner-muted {
      background: #334155;
    }
    .banner-count {
      font-size: 7.5pt;
      font-weight: 800;
      border: 0.8pt solid #ffffff;
      border-radius: 4px;
      padding: 1px 7px;
      white-space: nowrap;
    }
    table {
      width: 100%;
      border-collapse: collapse;
    }
    thead { display: table-header-group; }
    tr {
      break-inside: avoid;
      page-break-inside: avoid;
    }
    th {
      text-align: left;
      font-size: 7.5pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #0f172a;
      background: #f1f5f9;
      border-bottom: 1.2pt solid #334155;
      border-right: 0.6pt solid #94a3b8;
      padding: 4.5px 7px;
    }
    th:last-child { border-right: none; }
    td {
      font-size: 8.5pt;
      padding: 4.5px 7px;
      border-bottom: 0.6pt solid #94a3b8;
      border-right: 0.6pt solid #cbd5e1;
      vertical-align: middle;
    }
    td:last-child { border-right: none; }
    tbody tr:last-child td { border-bottom: none; }
    .col-num { width: 32px; text-align: center; font-weight: 700; color: #334155; }
    .col-title { width: auto; word-break: break-word; }
    .col-item { width: 120px; color: #1e293b; font-weight: 600; word-break: break-word; }
    .col-size { width: 68px; text-align: right; white-space: nowrap; font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 8pt; }
    .col-date { width: 122px; white-space: nowrap; font-size: 8pt; color: #334155; }
    .col-kind { width: 62px; text-align: center; font-size: 8pt; }
    .col-status { width: 82px; text-align: center; }
    .file-title { font-weight: 700; color: #0f172a; }
    .file-sub { font-size: 7.3pt; color: #475569; margin-top: 1px; }
    .stamp {
      display: inline-block;
      font-size: 6.8pt;
      font-weight: 800;
      letter-spacing: 0.05em;
      padding: 1px 6px;
      border-radius: 3px;
      border: 1pt solid #0f172a;
      white-space: nowrap;
    }
    .stamp-ok { color: #065f46; border-color: #065f46; background: #ecfdf5; }
    .stamp-fail { color: #991b1b; border-color: #991b1b; background: #fef2f2; }
    .stamp-pend { color: #475569; border-color: #64748b; background: #f1f5f9; }
    .empty-note { padding: 10px 12px; font-style: italic; color: #475569; }
    .empty-page {
      text-align: center;
      color: #475569;
      border: 1pt dashed #64748b;
      border-radius: 6px;
      padding: 32px 16px;
    }
  </style>
</head>
<body>
  <div class="report-placard">
    <div class="placard-main">
      <div>
        <div class="placard-eyebrow">FILEMAP  •  BACKUP FILES REPORT</div>
        <h1>${escapeHtml(plan.title)}</h1>
        <div class="placard-sub">${escapeHtml(plan.subtitle)}</div>
      </div>
      <div class="count-box">
        <div class="count-num">${plan.totalFiles}</div>
        <div class="count-lbl">${plan.totalFiles === 1 ? 'FILE' : 'FILES'}</div>
      </div>
    </div>
    <div class="placard-meta">
      <span>Total Size: <strong>${escapeHtml(formatBytes(plan.totalBytes))}</strong></span>
      <span>Months: <strong>${plan.monthCount}</strong></span>
      <span>Printed: <strong>${escapeHtml(printedDate)}</strong></span>
    </div>
  </div>

  ${summaryTableHtml}
  ${bodyContent}
</body>
</html>`;
}

export async function generateBackupReportPdf(
  backup: BackupData,
  reportFiles: BackupReportFileEntry[],
  options: BackupPdfOptions,
  outputPath: string
): Promise<{ fileCount: number }> {
  const selectedItemName =
    options.itemId && options.itemId !== 'all'
      ? backup.items.find((i) => i.id === options.itemId)?.name
      : undefined;
  const plan = buildBackupReportPlan(reportFiles, options, selectedItemName);
  const html = buildBackupReportPdfHtml(backup, reportFiles, options);

  const tmpDir = app.getPath('temp') || os.tmpdir();
  const tmpHtmlPath = path.join(
    tmpDir,
    `filemap-backup-pdf-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}.html`
  );

  let printWin: BrowserWindow | null = null;
  try {
    await fs.writeFile(tmpHtmlPath, html, 'utf8');

    printWin = new BrowserWindow({
      show: false,
      width: 1024,
      height: 768,
      webPreferences: {
        sandbox: true,
        contextIsolation: true,
        javascript: false,
        partition: 'filemap-pdf-temp',
      },
    });

    await printWin.loadFile(tmpHtmlPath);

    const footerLeft = escapeHtml(plan.title);
    const printedDate = escapeHtml(
      new Date().toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    );
    const pdfBuffer = await printWin.webContents.printToPDF({
      printBackground: true,
      pageSize: 'A4',
      displayHeaderFooter: true,
      headerTemplate: '<div></div>',
      footerTemplate: `
        <div style="width:100%;font-size:7.5px;color:#334155;padding:0 10mm;display:flex;justify-content:space-between;align-items:center;border-top:0.5px solid #cbd5e1;padding-top:3px;font-family:-apple-system,Segoe UI,Arial,sans-serif;">
          <span><strong>${footerLeft}</strong></span>
          <span>Printed ${printedDate}</span>
          <span>Page <strong><span class="pageNumber"></span></strong> of <strong><span class="totalPages"></span></strong></span>
        </div>`,
    });

    await fs.writeFile(outputPath, pdfBuffer);
    return { fileCount: plan.totalFiles };
  } finally {
    if (printWin && !printWin.isDestroyed()) {
      printWin.destroy();
    }
    await fs.unlink(tmpHtmlPath).catch(() => {});
  }
}
