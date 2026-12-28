import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileDown,
  RefreshCw,
} from 'lucide-react';
import type {
  BackupData,
  BackupPdfGroupMode,
  BackupPdfOptions,
  BackupPdfPeriod,
  BackupReportFileEntry,
} from '../types';
import { buildBackupReportPlan, getAvailableMonths } from '@/utils/backupPdfHelper';
import { formatBytes } from '@/utils/fileMapHelpers';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

interface BackupPdfModalProps {
  backup: BackupData;
  isEmployee: boolean;
  onNotify: (msg: string) => void;
  onClose: () => void;
}

export function BackupPdfModal({
  backup,
  isEmployee,
  onNotify,
  onClose,
}: BackupPdfModalProps) {
  const [reportFiles, setReportFiles] = useState<BackupReportFileEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [groupBy, setGroupBy] = useState<BackupPdfGroupMode>('month');
  const [period, setPeriod] = useState<BackupPdfPeriod>('all');
  const [selectedMonth, setSelectedMonth] = useState<string>('');
  const [itemId, setItemId] = useState<string>('all');
  const [includeSummaryTable, setIncludeSummaryTable] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [savedPath, setSavedPath] = useState<string | null>(null);

  const fetchFiles = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const res = await window.fileMapApi.getBackupReportFiles();
      if (res.ok) {
        setReportFiles(res.files ?? []);
      } else {
        setReportFiles([]);
        setLoadError(res.error ?? 'Failed to scan backup files.');
      }
    } catch (err) {
      setReportFiles([]);
      setLoadError(err instanceof Error ? err.message : 'Failed to scan backup files.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchFiles();
  }, [fetchFiles]);

  const itemFilteredFiles = useMemo(() => {
    if (itemId === 'all') return reportFiles;
    return reportFiles.filter((f) => f.itemId === itemId);
  }, [reportFiles, itemId]);

  const availableMonths = useMemo(
    () => getAvailableMonths(itemFilteredFiles),
    [itemFilteredFiles]
  );

  useEffect(() => {
    if (period !== 'month') return;
    if (availableMonths.length === 0) {
      setSelectedMonth('');
      return;
    }
    if (!availableMonths.some((m) => m.key === selectedMonth)) {
      setSelectedMonth(availableMonths[0].key);
    }
  }, [period, availableMonths, selectedMonth]);

  useEffect(() => {
    setSavedPath(null);
  }, [groupBy, period, selectedMonth, itemId, includeSummaryTable]);

  const options: BackupPdfOptions = useMemo(
    () => ({
      groupBy,
      period,
      selectedMonth: period === 'month' ? selectedMonth : undefined,
      itemId,
      includeSummaryTable,
    }),
    [groupBy, period, selectedMonth, itemId, includeSummaryTable]
  );

  const selectedItemName =
    itemId !== 'all' ? backup.items.find((i) => i.id === itemId)?.name : undefined;

  const plan = useMemo(
    () => buildBackupReportPlan(reportFiles, options, selectedItemName),
    [reportFiles, options, selectedItemName]
  );

  const canExport = !loading && !loadError && !generating && (plan.totalFiles > 0 || (includeSummaryTable && backup.items.length > 0));

  const handleGenerate = async () => {
    if (!canExport) return;
    setGenerating(true);
    try {
      const res = await window.fileMapApi.exportBackupPdf(options);
      if (res.canceled) return;
      if (res.ok && res.filePath) {
        setSavedPath(res.filePath);
        onNotify(
          `Backup PDF saved (${res.fileCount ?? plan.totalFiles} files) to ${res.filePath}`
        );
      } else {
        onNotify(res.error ?? 'Failed to generate backup PDF');
      }
    } finally {
      setGenerating(false);
    }
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl" onClose={onClose}>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileDown size={19} className="text-primary" />
            Backup Files PDF Report
          </DialogTitle>
          <DialogDescription>
            Download a printable A4 report of backed-up files grouped month-wise or sorted
            by most recently updated date{isEmployee ? ' (fetched from Admin).' : '.'}
          </DialogDescription>
        </DialogHeader>

        {loading ? (
          <div className="flex items-center justify-center gap-2 py-12 text-sm text-muted-foreground">
            <RefreshCw size={16} className="animate-spin" />
            Scanning backed-up files{isEmployee ? ' on Admin' : ''}...
          </div>
        ) : loadError ? (
          <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-destructive/40 bg-red-50/40 p-8 text-center">
            <AlertCircle size={22} className="text-destructive" />
            <div className="text-sm font-semibold text-foreground">
              Could not load backup files
            </div>
            <p className="max-w-md text-xs text-muted-foreground">{loadError}</p>
            <Button type="button" size="xs" variant="outline" onClick={fetchFiles}>
              <RefreshCw size={12} />
              Retry
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Report Mode */}
            <div>
              <div className="mb-2 text-xs font-semibold text-foreground">Report layout</div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setGroupBy('month')}
                  className={cn(
                    'flex cursor-pointer flex-col items-start gap-1 rounded-xl border p-3 text-left transition-colors',
                    groupBy === 'month'
                      ? 'border-primary bg-primary/5 ring-1 ring-primary/30'
                      : 'border-border bg-card hover:bg-secondary/50'
                  )}
                >
                  <span
                    className={cn(
                      'flex items-center gap-1.5 text-xs font-bold',
                      groupBy === 'month' ? 'text-primary' : 'text-foreground'
                    )}
                  >
                    <Calendar size={15} />
                    Month Wise
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    Group files under each month (Dec 2026, Nov 2026…)
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setGroupBy('updated')}
                  className={cn(
                    'flex cursor-pointer flex-col items-start gap-1 rounded-xl border p-3 text-left transition-colors',
                    groupBy === 'updated'
                      ? 'border-primary bg-primary/5 ring-1 ring-primary/30'
                      : 'border-border bg-card hover:bg-secondary/50'
                  )}
                >
                  <span
                    className={cn(
                      'flex items-center gap-1.5 text-xs font-bold',
                      groupBy === 'updated' ? 'text-primary' : 'text-foreground'
                    )}
                  >
                    <Clock size={15} />
                    Recently Updated
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    Flat list sorted by latest modified date first
                  </span>
                </button>
              </div>
            </div>

            {/* Period & Backup Item Filters */}
            <div className="grid grid-cols-1 gap-3 rounded-xl border border-border bg-slate-50/70 p-3.5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Date / Month Filter
                </label>
                <select
                  value={period}
                  onChange={(e) => setPeriod(e.target.value as BackupPdfPeriod)}
                  className="h-9 w-full rounded-lg border border-input bg-card px-2.5 text-xs text-foreground outline-none focus:ring-2 focus:ring-ring/40"
                >
                  <option value="all">All Time / All Months</option>
                  <option value="month">Specific Month</option>
                  <option value="today">Updated Today</option>
                  <option value="7d">Last 7 Days</option>
                  <option value="30d">Last 30 Days</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Backup Folder / File
                </label>
                <select
                  value={itemId}
                  onChange={(e) => setItemId(e.target.value)}
                  className="h-9 w-full rounded-lg border border-input bg-card px-2.5 text-xs text-foreground outline-none focus:ring-2 focus:ring-ring/40"
                >
                  <option value="all">All Backup Items ({backup.items.length})</option>
                  {backup.items.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name} ({item.kind})
                    </option>
                  ))}
                </select>
              </div>

              {period === 'month' && (
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Choose Month
                  </label>
                  <select
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                    disabled={availableMonths.length === 0}
                    className="h-9 w-full rounded-lg border border-input bg-card px-2.5 text-xs text-foreground outline-none focus:ring-2 focus:ring-ring/40 disabled:opacity-60"
                  >
                    {availableMonths.length === 0 ? (
                      <option value="">No months found</option>
                    ) : (
                      availableMonths.map((m) => (
                        <option key={m.key} value={m.key}>
                          {m.label} ({m.count} {m.count === 1 ? 'file' : 'files'} •{' '}
                          {formatBytes(m.totalBytes)})
                        </option>
                      ))
                    )}
                  </select>
                </div>
              )}
            </div>

            {/* Summary Table Toggle */}
            <div className="flex items-center justify-between gap-2 rounded-xl border border-border bg-card px-3.5 py-2.5 text-xs">
              <div>
                <div className="font-semibold text-foreground">
                  Include backup status summary table
                </div>
                <div className="text-[11px] text-muted-foreground">
                  Shows Backed Up / Pending / Failed status for each backup item at the top.
                </div>
              </div>
              <Switch
                checked={includeSummaryTable}
                onCheckedChange={setIncludeSummaryTable}
              />
            </div>

            {/* Live Month Breakdown Preview */}
            <div className="rounded-xl border border-border bg-slate-50/70 p-3">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-semibold text-foreground">
                  Report Preview
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge variant="success">
                    {plan.totalFiles.toLocaleString()}{' '}
                    {plan.totalFiles === 1 ? 'file' : 'files'}
                  </Badge>
                  <Badge variant="secondary">{formatBytes(plan.totalBytes)}</Badge>
                  <Badge variant="secondary">
                    {plan.monthCount} {plan.monthCount === 1 ? 'month' : 'months'}
                  </Badge>
                </div>
              </div>

              {plan.monthGroups.length === 0 ? (
                <div className="rounded-lg border border-dashed border-slate-300 bg-white p-4 text-center text-xs text-muted-foreground">
                  No files match the selected date / backup filter.
                </div>
              ) : (
                <div className="max-h-40 space-y-1.5 overflow-y-auto pr-1 text-xs">
                  {plan.monthGroups.map((grp) => (
                    <button
                      key={grp.monthKey}
                      type="button"
                      onClick={() => {
                        setPeriod('month');
                        setSelectedMonth(grp.monthKey);
                      }}
                      title={`Click to filter report to ${grp.label}`}
                      className="flex w-full cursor-pointer items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-left transition-colors hover:border-primary/40 hover:bg-primary/5"
                    >
                      <span className="font-semibold text-foreground">{grp.label}</span>
                      <span className="text-[11px] text-muted-foreground">
                        {grp.files.length.toLocaleString()}{' '}
                        {grp.files.length === 1 ? 'file' : 'files'} •{' '}
                        {formatBytes(grp.totalBytes)}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Saved Feedback */}
            {savedPath && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs">
                <div className="flex min-w-0 items-center gap-2 text-emerald-800">
                  <CheckCircle2 size={15} className="shrink-0 text-emerald-600" />
                  <span className="truncate font-medium" title={savedPath}>
                    Saved: {savedPath}
                  </span>
                </div>
                <Button
                  type="button"
                  size="xs"
                  variant="outline"
                  onClick={() => window.fileMapApi.openPdfFile(savedPath)}
                >
                  <ExternalLink size={12} />
                  Open PDF
                </Button>
              </div>
            )}

            {/* Footer */}
            <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
              <span className="truncate text-[11px] text-muted-foreground">
                File: <code>{plan.suggestedFileName}</code>
              </span>
              <div className="flex items-center gap-2">
                <Button type="button" variant="outline" size="sm" onClick={onClose}>
                  Close
                </Button>
                <Button
                  type="button"
                  size="sm"
                  disabled={!canExport}
                  onClick={handleGenerate}
                >
                  {generating ? (
                    <>
                      <RefreshCw size={14} className="animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <FileDown size={14} />
                      Download PDF
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
