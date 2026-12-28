import type { BackupPdfOptions, BackupReportFileEntry } from '../types';

export function toLocalMonthKey(dateInput: Date | number | string): string {
  const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
  if (Number.isNaN(d.getTime())) return 'unknown';
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

export function formatMonthLabel(monthKey: string): string {
  if (!monthKey || monthKey === 'unknown') return 'Unknown Date';
  const [yStr, mStr] = monthKey.split('-');
  const y = Number(yStr);
  const m = Number(mStr);
  if (!Number.isFinite(y) || !Number.isFinite(m) || m < 1 || m > 12) {
    return monthKey;
  }
  const d = new Date(y, m - 1, 1);
  return d.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
}

export interface BackupMonthSummary {
  key: string;
  label: string;
  count: number;
  totalBytes: number;
}

export function getAvailableMonths(
  files: BackupReportFileEntry[]
): BackupMonthSummary[] {
  const map = new Map<string, { count: number; totalBytes: number }>();
  for (const f of files) {
    const key = f.monthKey || toLocalMonthKey(f.modifiedAt);
    const prev = map.get(key) ?? { count: 0, totalBytes: 0 };
    prev.count += 1;
    prev.totalBytes += f.sizeBytes;
    map.set(key, prev);
  }
  return Array.from(map.entries())
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([key, stats]) => ({
      key,
      label: formatMonthLabel(key),
      count: stats.count,
      totalBytes: stats.totalBytes,
    }));
}

export interface BackupMonthGroup {
  monthKey: string;
  label: string;
  files: BackupReportFileEntry[];
  totalBytes: number;
}

export interface BackupReportPlan {
  title: string;
  subtitle: string;
  suggestedFileName: string;
  filteredFiles: BackupReportFileEntry[];
  monthGroups: BackupMonthGroup[];
  totalFiles: number;
  totalBytes: number;
  monthCount: number;
}

function sanitizeSlug(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
}

export function buildBackupReportPlan(
  allFiles: BackupReportFileEntry[],
  options: BackupPdfOptions,
  selectedItemName?: string
): BackupReportPlan {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const dayMs = 24 * 60 * 60 * 1000;

  let filtered = allFiles;

  if (options.itemId && options.itemId !== 'all') {
    filtered = filtered.filter((f) => f.itemId === options.itemId);
  }

  let periodLabel = 'All Time';
  let periodSlug = 'all';

  if (options.period === 'today') {
    filtered = filtered.filter((f) => new Date(f.modifiedAt).getTime() >= startOfToday);
    periodLabel = 'Updated Today';
    periodSlug = 'today';
  } else if (options.period === '7d') {
    const cutoff = startOfToday - 6 * dayMs;
    filtered = filtered.filter((f) => new Date(f.modifiedAt).getTime() >= cutoff);
    periodLabel = 'Last 7 Days';
    periodSlug = 'last-7-days';
  } else if (options.period === '30d') {
    const cutoff = startOfToday - 29 * dayMs;
    filtered = filtered.filter((f) => new Date(f.modifiedAt).getTime() >= cutoff);
    periodLabel = 'Last 30 Days';
    periodSlug = 'last-30-days';
  } else if (options.period === 'month' && options.selectedMonth) {
    filtered = filtered.filter(
      (f) => (f.monthKey || toLocalMonthKey(f.modifiedAt)) === options.selectedMonth
    );
    periodLabel = formatMonthLabel(options.selectedMonth);
    periodSlug = options.selectedMonth;
  }

  // Sort newest updated first, then alphabetically by file name
  const sorted = [...filtered].sort((a, b) => {
    const tDiff = new Date(b.modifiedAt).getTime() - new Date(a.modifiedAt).getTime();
    if (tDiff !== 0) return tDiff;
    return a.fileName.localeCompare(b.fileName, undefined, {
      sensitivity: 'base',
      numeric: true,
    });
  });

  const groupMap = new Map<string, BackupReportFileEntry[]>();
  for (const f of sorted) {
    const key = f.monthKey || toLocalMonthKey(f.modifiedAt);
    const list = groupMap.get(key) ?? [];
    list.push(f);
    groupMap.set(key, list);
  }

  const monthGroups: BackupMonthGroup[] = Array.from(groupMap.entries())
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([monthKey, groupFiles]) => ({
      monthKey,
      label: formatMonthLabel(monthKey),
      files: groupFiles,
      totalBytes: groupFiles.reduce((sum, f) => sum + f.sizeBytes, 0),
    }));

  const totalBytes = sorted.reduce((sum, f) => sum + f.sizeBytes, 0);
  const dateTag = toLocalMonthKey(now) + '-' + String(now.getDate()).padStart(2, '0');
  const itemPart = selectedItemName ? ` — ${selectedItemName}` : '';
  const itemSlug = selectedItemName ? `-${sanitizeSlug(selectedItemName)}` : '';

  const title =
    options.groupBy === 'month'
      ? options.period === 'month' && options.selectedMonth
        ? `Backup Files — ${formatMonthLabel(options.selectedMonth)}${itemPart}`
        : `Backup Files — Month Wise${itemPart}`
      : `Backup Files — Recently Updated${itemPart}`;

  const subtitle = `${options.groupBy === 'month' ? 'Grouped by Month' : 'Sorted by Latest Updated'} • Period: ${periodLabel}`;

  const suggestedFileName =
    options.groupBy === 'month'
      ? `filemap-backup-month-${periodSlug}${itemSlug}-${dateTag}.pdf`
      : `filemap-backup-updated-${periodSlug}${itemSlug}-${dateTag}.pdf`;

  return {
    title,
    subtitle,
    suggestedFileName,
    filteredFiles: sorted,
    monthGroups,
    totalFiles: sorted.length,
    totalBytes,
    monthCount: monthGroups.length,
  };
}
