import type { LocationType, OfficeFile, OfficeLocation, PdfExportOptions } from '../types';

export const LOCATION_TYPE_LABEL: Record<LocationType, string> = {
  room: 'Room',
  cabinet: 'Cupboard / Cabinet',
  shelf: 'Shelf / Rack',
  drawer: 'Drawer',
  box: 'Box / Carton',
  desk: 'Desk / Table',
};

export function compareAlpha(a: string, b: string): number {
  return a.localeCompare(b, undefined, { sensitivity: 'base', numeric: true });
}

export interface PdfLocationBlock {
  location: OfficeLocation;
  relativePath: string; // e.g. "Steel Cabinet A › Top Shelf 1" (or location.name if root directly)
  isRoomDirect: boolean;
  files: OfficeFile[];
}

export interface PdfRoomSection {
  room: OfficeLocation;
  blocks: PdfLocationBlock[];
  totalFiles: number;
  subLocationCount: number;
}

export interface PdfDirectoryPlan {
  title: string;
  subtitle: string;
  suggestedFileName: string;
  sections: PdfRoomSection[];
  unassignedFiles: OfficeFile[];
  totalRooms: number;
  totalLocations: number;
  totalFiles: number;
}

export interface RoomChoice {
  room: OfficeLocation;
  totalFiles: number;
}

export interface LocationChoice {
  location: OfficeLocation;
  depth: number;
  relativeLabel: string;
  totalFiles: number; // includes files in descendants
}

function sanitizeFileName(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

function buildChildrenMap(locations: OfficeLocation[]): Map<string, OfficeLocation[]> {
  const map = new Map<string, OfficeLocation[]>();
  for (const loc of locations) {
    if (!loc.parentId) continue;
    const list = map.get(loc.parentId) ?? [];
    list.push(loc);
    map.set(loc.parentId, list);
  }
  for (const list of map.values()) {
    list.sort((a, b) => compareAlpha(a.name, b.name));
  }
  return map;
}

function buildFilesByLocation(
  files: OfficeFile[],
  sortBy: 'title' | 'fileCode'
): Map<string, OfficeFile[]> {
  const map = new Map<string, OfficeFile[]>();
  for (const f of files) {
    const key = f.locationId ?? '__unassigned__';
    const list = map.get(key) ?? [];
    list.push(f);
    map.set(key, list);
  }
  for (const list of map.values()) {
    list.sort((a, b) => {
      if (sortBy === 'fileCode') {
        const cmp = compareAlpha(a.fileCode || '', b.fileCode || '');
        if (cmp !== 0) return cmp;
      }
      const titleCmp = compareAlpha(a.title || '', b.title || '');
      if (titleCmp !== 0) return titleCmp;
      return compareAlpha(a.fileCode || '', b.fileCode || '');
    });
  }
  return map;
}

/**
 * Returns top-level "rooms" (locations with type === 'room' and no parent, or any orphan top-level location),
 * sorted alphabetically.
 */
export function getSortedRooms(
  locations: OfficeLocation[],
  files: OfficeFile[]
): RoomChoice[] {
  const locIds = new Set(locations.map((l) => l.id));
  const childrenMap = buildChildrenMap(locations);
  const filesByLoc = buildFilesByLocation(files, 'title');

  const countSubtree = (locId: string, visited = new Set<string>()): number => {
    if (visited.has(locId)) return 0;
    visited.add(locId);
    let count = (filesByLoc.get(locId) ?? []).length;
    for (const child of childrenMap.get(locId) ?? []) {
      count += countSubtree(child.id, visited);
    }
    return count;
  };

  const roots = locations.filter((l) => !l.parentId || !locIds.has(l.parentId));
  roots.sort((a, b) => compareAlpha(a.name, b.name));

  return roots.map((room) => ({
    room,
    totalFiles: countSubtree(room.id),
  }));
}

/**
 * Returns all descendant locations inside a room (e.g., cupboards, cabinets, shelves, drawers, boxes)
 * sorted alphabetically at every tree level.
 */
export function getRoomLocationChoices(
  roomId: string,
  locations: OfficeLocation[],
  files: OfficeFile[]
): LocationChoice[] {
  const childrenMap = buildChildrenMap(locations);
  const filesByLoc = buildFilesByLocation(files, 'title');

  const countSubtree = (locId: string, visited = new Set<string>()): number => {
    if (visited.has(locId)) return 0;
    visited.add(locId);
    let count = (filesByLoc.get(locId) ?? []).length;
    for (const child of childrenMap.get(locId) ?? []) {
      count += countSubtree(child.id, visited);
    }
    return count;
  };

  const out: LocationChoice[] = [];
  const visited = new Set<string>([roomId]);

  const walk = (parentId: string, depth: number, prefix: string) => {
    const children = childrenMap.get(parentId) ?? [];
    for (const child of children) {
      if (visited.has(child.id)) continue;
      visited.add(child.id);
      const label = prefix ? `${prefix} › ${child.name}` : child.name;
      out.push({
        location: child,
        depth,
        relativeLabel: label,
        totalFiles: countSubtree(child.id),
      });
      walk(child.id, depth + 1, label);
    }
  };

  walk(roomId, 0, '');
  return out;
}

/**
 * Finds the top-level room ancestor for any location ID.
 */
export function findRootRoomId(
  locationId: string | null,
  locations: OfficeLocation[]
): string | null {
  if (!locationId) return null;
  const byId = new Map(locations.map((l) => [l.id, l]));
  const visited = new Set<string>();
  let curr = byId.get(locationId);
  while (curr && !visited.has(curr.id)) {
    visited.add(curr.id);
    if (!curr.parentId || !byId.has(curr.parentId)) {
      return curr.id;
    }
    curr = byId.get(curr.parentId);
  }
  return null;
}

export function buildPdfDirectoryPlan(
  locations: OfficeLocation[],
  files: OfficeFile[],
  options: PdfExportOptions
): PdfDirectoryPlan {
  const byId = new Map(locations.map((l) => [l.id, l]));
  const locIds = new Set(byId.keys());
  const childrenMap = buildChildrenMap(locations);
  const filesByLoc = buildFilesByLocation(files, options.sortBy);
  const dateTag = new Date().toISOString().slice(0, 10);

  const collectBlocksUnder = (
    startLoc: OfficeLocation,
    isRootRoom: boolean
  ): { blocks: PdfLocationBlock[]; totalFiles: number; subLocationCount: number } => {
    const blocks: PdfLocationBlock[] = [];
    let totalFiles = 0;
    let subLocationCount = 0;
    const visited = new Set<string>();

    const walk = (loc: OfficeLocation, relPath: string, directRoom: boolean) => {
      if (visited.has(loc.id)) return;
      visited.add(loc.id);
      const locFiles = filesByLoc.get(loc.id) ?? [];
      if (!directRoom) subLocationCount += 1;

      if (locFiles.length > 0 || options.includeEmpty) {
        blocks.push({
          location: loc,
          relativePath: relPath,
          isRoomDirect: directRoom,
          files: locFiles,
        });
      }
      totalFiles += locFiles.length;

      const children = childrenMap.get(loc.id) ?? [];
      for (const child of children) {
        const childPath = relPath ? `${relPath} › ${child.name}` : child.name;
        walk(child, childPath, false);
      }
    };

    if (isRootRoom) {
      walk(startLoc, '', true);
    } else {
      walk(startLoc, startLoc.name, false);
    }

    return { blocks, totalFiles, subLocationCount };
  };

  let title = 'Office File Directory';
  let subtitle = 'All Rooms & Cupboards (Alphabetical Order)';
  let fileSlug = 'all-rooms';
  const sections: PdfRoomSection[] = [];
  let unassignedFiles: OfficeFile[] = [];

  if (options.scope === 'location' && options.locationId && byId.has(options.locationId)) {
    const targetLoc = byId.get(options.locationId)!;
    const rootRoomId = findRootRoomId(targetLoc.id, locations);
    const rootRoom = rootRoomId ? byId.get(rootRoomId) : undefined;
    const roomName = rootRoom?.name ?? targetLoc.name;
    const isSameAsRoom = rootRoom?.id === targetLoc.id;

    // Build path from room down to targetLoc
    const chain: OfficeLocation[] = [];
    const seen = new Set<string>();
    let cursor: OfficeLocation | undefined = targetLoc;
    while (cursor && !seen.has(cursor.id)) {
      seen.add(cursor.id);
      chain.unshift(cursor);
      cursor = cursor.parentId ? byId.get(cursor.parentId) : undefined;
    }
    const fullPathLabel = chain.map((c) => c.name).join(' › ');

    const collected = collectBlocksUnder(targetLoc, isSameAsRoom);
    sections.push({
      room: rootRoom ?? targetLoc,
      blocks: collected.blocks,
      totalFiles: collected.totalFiles,
      subLocationCount: collected.subLocationCount,
    });

    title = isSameAsRoom ? `${roomName} — File Directory` : `${fullPathLabel}`;
    subtitle = isSameAsRoom
      ? `Room Directory (Alphabetical by ${options.sortBy === 'fileCode' ? 'File Number' : 'File Name'})`
      : `Scoped Export: ${fullPathLabel} (Alphabetical by ${options.sortBy === 'fileCode' ? 'File Number' : 'File Name'})`;
    fileSlug = sanitizeFileName(chain.map((c) => c.name).join('-')) || 'location';
  } else if (options.scope === 'room' && options.roomId && byId.has(options.roomId)) {
    const room = byId.get(options.roomId)!;
    const collected = collectBlocksUnder(room, true);
    sections.push({
      room,
      blocks: collected.blocks,
      totalFiles: collected.totalFiles,
      subLocationCount: collected.subLocationCount,
    });
    title = `${room.name} — File Directory`;
    subtitle = `Room & Cupboards (Alphabetical by ${options.sortBy === 'fileCode' ? 'File Number' : 'File Name'})`;
    fileSlug = sanitizeFileName(room.name) || 'room';
  } else {
    // Whole office: all root rooms sorted alphabetically
    const roots = locations
      .filter((l) => !l.parentId || !locIds.has(l.parentId))
      .sort((a, b) => compareAlpha(a.name, b.name));

    for (const room of roots) {
      const collected = collectBlocksUnder(room, true);
      if (collected.totalFiles > 0 || options.includeEmpty) {
        sections.push({
          room,
          blocks: collected.blocks,
          totalFiles: collected.totalFiles,
          subLocationCount: collected.subLocationCount,
        });
      }
    }

    if (options.includeUnassigned) {
      // Include files with no locationId OR pointing to a deleted/unknown locationId
      const missing: OfficeFile[] = [];
      for (const f of files) {
        if (!f.locationId || !locIds.has(f.locationId)) {
          missing.push(f);
        }
      }
      missing.sort((a, b) => {
        if (options.sortBy === 'fileCode') {
          const cmp = compareAlpha(a.fileCode || '', b.fileCode || '');
          if (cmp !== 0) return cmp;
        }
        return compareAlpha(a.title || '', b.title || '');
      });
      unassignedFiles = missing;
    }

    subtitle = `All Rooms & Cupboards (Alphabetical by ${options.sortBy === 'fileCode' ? 'File Number' : 'File Name'})`;
  }

  const totalRooms = sections.length;
  const totalLocations = sections.reduce((sum, s) => sum + s.subLocationCount, 0);
  const totalFiles =
    sections.reduce((sum, s) => sum + s.totalFiles, 0) + unassignedFiles.length;

  return {
    title,
    subtitle,
    suggestedFileName: `filemap-${fileSlug}-${dateTag}.pdf`,
    sections,
    unassignedFiles,
    totalRooms,
    totalLocations,
    totalFiles,
  };
}
