import type { BackupData, BackupDestination, BackupItem } from '../types';

export function getNormalizedDestinations(backup: BackupData): BackupDestination[] {
  const raw = Array.isArray(backup.destinations) ? backup.destinations : [];
  const valid = raw
    .filter((d) => d && typeof d.id === 'string' && d.id.trim())
    .map((d) => ({
      id: d.id,
      name: (d.name || 'Backup Location').trim(),
      path: typeof d.path === 'string' ? d.path : '',
      assignedTo: d.assignedTo?.trim() || undefined,
      assignedIp: d.assignedIp?.trim() || undefined,
      isDefault: Boolean(d.isDefault),
    }));

  if (valid.length === 0) {
    if (backup.destinationPath && backup.destinationPath.trim()) {
      return [
        {
          id: 'dest_default',
          name: 'Default Location',
          path: backup.destinationPath.trim(),
          isDefault: true,
        },
      ];
    }
    return [];
  }

  // Ensure exactly one default destination
  const defaultIdx = valid.findIndex((d) => d.isDefault);
  return valid.map((d, idx) => ({
    ...d,
    isDefault: defaultIdx >= 0 ? idx === defaultIdx : idx === 0,
  }));
}

export function normalizeBackupData(backup: BackupData): BackupData {
  const destinations = getNormalizedDestinations(backup);
  const defaultDest = destinations.find((d) => d.isDefault) ?? destinations[0];
  return {
    destinationPath: defaultDest?.path || backup.destinationPath || '',
    destinations,
    items: Array.isArray(backup.items) ? backup.items : [],
  };
}

export function resolveBackupDestination(
  backup: BackupData,
  opts?: {
    item?: BackupItem | null;
    destinationId?: string | null;
    clientIp?: string | null;
  }
): BackupDestination | null {
  const destinations = getNormalizedDestinations(backup);
  if (destinations.length === 0) return null;

  // 1. Explicit destinationId
  if (opts?.destinationId) {
    const found = destinations.find((d) => d.id === opts.destinationId);
    if (found) return found;
  }

  // 2. Item's saved destinationId
  if (opts?.item?.destinationId) {
    const found = destinations.find((d) => d.id === opts.item?.destinationId);
    if (found) return found;
  }

  // 3. Employee IP auto-assignment
  if (opts?.clientIp) {
    const cleanIp = opts.clientIp.replace(/^::ffff:/, '').trim();
    if (cleanIp) {
      const byIp = destinations.find(
        (d) => d.assignedIp && d.assignedIp.replace(/^::ffff:/, '').trim() === cleanIp
      );
      if (byIp) return byIp;
    }
  }

  // 4. Default destination (or first)
  return destinations.find((d) => d.isDefault) ?? destinations[0];
}

export function findDestinationForLocalIps(
  backup: BackupData,
  localIps: string[]
): BackupDestination | null {
  const destinations = getNormalizedDestinations(backup);
  if (destinations.length === 0 || localIps.length === 0) return null;
  const ipSet = new Set(localIps.map((ip) => ip.trim()));
  return destinations.find((d) => d.assignedIp && ipSet.has(d.assignedIp.trim())) ?? null;
}
