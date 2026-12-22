import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  FileDown,
  FileText,
  FolderTree,
  MapPin,
  RefreshCw,
  Tag,
} from 'lucide-react';
import type {
  OfficeFile,
  OfficeLocation,
  PdfExportOptions,
  PdfLabelItem,
  PdfLabelPerPage,
} from '../types';
import {
  buildPdfDirectoryPlan,
  findRootRoomId,
  getRoomLocationChoices,
  getSortedRooms,
  LOCATION_TYPE_LABEL,
} from '@/utils/pdfTreeHelper';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

interface PdfExportModalProps {
  locations: OfficeLocation[];
  files: OfficeFile[];
  initialLocationId?: string | null;
  onNotify: (msg: string) => void;
  onClose: () => void;
}

type ModalTab = 'directory' | 'labels';
type LabelSource = 'custom' | 'places';
type PlaceBigTextMode = 'code' | 'letters' | 'name';

const LABEL_PRESETS: { label: string; value: string }[] = [
  { label: 'A–D', value: 'A, B, C, D' },
  { label: 'A–F', value: 'A, B, C, D, E, F' },
  { label: 'A–H', value: 'A, B, C, D, E, F, G, H' },
  {
    label: 'A–Z',
    value: Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i)).join(', '),
  },
  {
    label: '1–10',
    value: Array.from({ length: 10 }, (_, i) => String(i + 1)).join(', '),
  },
];

function indexToAlpha(index: number): string {
  let n = index;
  let out = '';
  do {
    out = String.fromCharCode(65 + (n % 26)) + out;
    n = Math.floor(n / 26) - 1;
  } while (n >= 0);
  return out;
}

function parseCustomLabels(raw: string): string[] {
  return raw
    .split(/[,\n\r;]+|\s{2,}/)
    .flatMap((part) => {
      const trimmed = part.trim();
      if (!trimmed) return [];
      // If user typed single space-separated tokens like "A B C B", split them
      if (!raw.includes(',') && !raw.includes('\n') && !raw.includes(';')) {
        return trimmed.split(/\s+/).filter(Boolean);
      }
      return [trimmed];
    })
    .filter(Boolean);
}

export function PdfExportModal({
  locations,
  files,
  initialLocationId,
  onNotify,
  onClose,
}: PdfExportModalProps) {
  const rooms = useMemo(() => getSortedRooms(locations, files), [locations, files]);

  const initialRoomId = useMemo(
    () => findRootRoomId(initialLocationId ?? null, locations),
    [initialLocationId, locations]
  );

  const initialScope: PdfExportOptions['scope'] = useMemo(() => {
    if (!initialLocationId || !initialRoomId) return 'all';
    return initialLocationId === initialRoomId ? 'room' : 'location';
  }, [initialLocationId, initialRoomId]);

  const [tab, setTab] = useState<ModalTab>('directory');

  // Shared scope state
  const [scope, setScope] = useState<PdfExportOptions['scope']>(initialScope);
  const [selectedRoomId, setSelectedRoomId] = useState<string>(
    initialRoomId ?? rooms[0]?.room.id ?? ''
  );
  const [selectedLocationId, setSelectedLocationId] = useState<string>(
    initialScope === 'location' && initialLocationId ? initialLocationId : ''
  );

  // Directory tab options
  const [sortBy, setSortBy] = useState<'title' | 'fileCode'>('title');
  const [includeUnassigned, setIncludeUnassigned] = useState(true);
  const [includeEmpty, setIncludeEmpty] = useState(false);
  const [pageBreakPerRoom, setPageBreakPerRoom] = useState(false);
  const [pageBreakPerCupboard, setPageBreakPerCupboard] = useState(true);
  const [groupByLetter, setGroupByLetter] = useState(true);

  // Labels tab options
  const [labelSource, setLabelSource] = useState<LabelSource>('custom');
  const [customInput, setCustomInput] = useState('A, B, C, D');
  const [customSubtitle, setCustomSubtitle] = useState('');
  const [placeBigTextMode, setPlaceBigTextMode] = useState<PlaceBigTextMode>('letters');
  const [includeRoomsInLabels, setIncludeRoomsInLabels] = useState(false);
  const [perPage, setPerPage] = useState<PdfLabelPerPage>(4);
  const [showCutLines, setShowCutLines] = useState(true);

  const [generating, setGenerating] = useState(false);
  const [savedPath, setSavedPath] = useState<string | null>(null);

  const roomLocations = useMemo(
    () => (selectedRoomId ? getRoomLocationChoices(selectedRoomId, locations, files) : []),
    [selectedRoomId, locations, files]
  );

  useEffect(() => {
    if (scope !== 'location') return;
    if (roomLocations.length === 0) {
      setSelectedLocationId('');
      return;
    }
    const stillValid = roomLocations.some((c) => c.location.id === selectedLocationId);
    if (!stillValid) {
      setSelectedLocationId(roomLocations[0].location.id);
    }
  }, [scope, roomLocations, selectedLocationId]);

  useEffect(() => {
    setSavedPath(null);
  }, [
    tab,
    scope,
    selectedRoomId,
    selectedLocationId,
    sortBy,
    includeUnassigned,
    includeEmpty,
    pageBreakPerRoom,
    pageBreakPerCupboard,
    groupByLetter,
    labelSource,
    customInput,
    customSubtitle,
    placeBigTextMode,
    includeRoomsInLabels,
    perPage,
    showCutLines,
  ]);

  const options: PdfExportOptions = useMemo(
    () => ({
      scope,
      roomId: scope === 'room' || scope === 'location' ? selectedRoomId || null : null,
      locationId: scope === 'location' ? selectedLocationId || null : null,
      sortBy,
      includeUnassigned: scope === 'all' ? includeUnassigned : false,
      includeEmpty,
      pageBreakPerRoom,
      pageBreakPerCupboard: scope !== 'location' ? pageBreakPerCupboard : false,
      groupByLetter,
    }),
    [
      scope,
      selectedRoomId,
      selectedLocationId,
      sortBy,
      includeUnassigned,
      includeEmpty,
      pageBreakPerRoom,
      pageBreakPerCupboard,
      groupByLetter,
    ]
  );

  const plan = useMemo(
    () => buildPdfDirectoryPlan(locations, files, options),
    [locations, files, options]
  );

  const generatedLabels: PdfLabelItem[] = useMemo(() => {
    if (labelSource === 'custom') {
      const tokens = parseCustomLabels(customInput);
      const sub = customSubtitle.trim();
      return tokens.map((token) => ({
        mainText: token,
        subtitle: sub || undefined,
      }));
    }

    // Build labels from rooms / cupboards / drawers (sorted alphabetically)
    const items: { loc: OfficeLocation; roomName: string; path: string }[] = [];
    const byId = new Map(locations.map((l) => [l.id, l]));

    const addRoomPlaces = (room: OfficeLocation) => {
      if (includeRoomsInLabels) {
        items.push({ loc: room, roomName: '', path: '' });
      }
      const choices = getRoomLocationChoices(room.id, locations, files);
      for (const c of choices) {
        items.push({ loc: c.location, roomName: room.name, path: c.relativeLabel });
      }
    };

    if (scope === 'location' && selectedLocationId && byId.has(selectedLocationId)) {
      const target = byId.get(selectedLocationId)!;
      const rootRoomId = findRootRoomId(target.id, locations);
      const rootRoom = rootRoomId ? byId.get(rootRoomId) : undefined;
      items.push({
        loc: target,
        roomName: rootRoom && rootRoom.id !== target.id ? rootRoom.name : '',
        path: target.name,
      });
      const subChoices = getRoomLocationChoices(target.id, locations, files);
      for (const c of subChoices) {
        items.push({
          loc: c.location,
          roomName: rootRoom ? `${rootRoom.name} › ${target.name}` : target.name,
          path: c.relativeLabel,
        });
      }
    } else if (scope === 'room' && selectedRoomId && byId.has(selectedRoomId)) {
      addRoomPlaces(byId.get(selectedRoomId)!);
    } else {
      for (const { room } of rooms) {
        addRoomPlaces(room);
      }
    }

    return items.map((entry, idx) => {
      const big =
        placeBigTextMode === 'letters'
          ? indexToAlpha(idx)
          : placeBigTextMode === 'name'
          ? entry.loc.name
          : entry.loc.code?.trim() || indexToAlpha(idx);
      const title = placeBigTextMode === 'name' ? entry.loc.code || LOCATION_TYPE_LABEL[entry.loc.type] : entry.loc.name;
      const subtitle = entry.roomName || LOCATION_TYPE_LABEL[entry.loc.type];
      return {
        mainText: big,
        title,
        subtitle,
      };
    });
  }, [
    labelSource,
    customInput,
    customSubtitle,
    locations,
    files,
    rooms,
    scope,
    selectedRoomId,
    selectedLocationId,
    placeBigTextMode,
    includeRoomsInLabels,
  ]);

  const dateTag = new Date().toISOString().slice(0, 10);
  const labelFileName =
    labelSource === 'custom'
      ? `filemap-letter-labels-${dateTag}.pdf`
      : `filemap-cupboard-labels-${dateTag}.pdf`;
  const labelPageCount = Math.max(1, Math.ceil(generatedLabels.length / perPage));

  const canExportDirectory =
    !generating &&
    (scope === 'all' ||
      (scope === 'room' && Boolean(selectedRoomId)) ||
      (scope === 'location' && Boolean(selectedLocationId)));

  const canExportLabels = !generating && generatedLabels.length > 0;

  const handleGenerate = async () => {
    if (tab === 'directory') {
      if (!canExportDirectory) return;
      setGenerating(true);
      try {
        const res = await window.fileMapApi.exportPdf(options);
        if (res.canceled) return;
        if (res.ok && res.filePath) {
          setSavedPath(res.filePath);
          onNotify(
            `PDF saved (${res.fileCount ?? plan.totalFiles} files) to ${res.filePath}`
          );
        } else {
          onNotify(res.error ?? 'Failed to generate PDF');
        }
      } finally {
        setGenerating(false);
      }
      return;
    }

    if (!canExportLabels) return;
    setGenerating(true);
    try {
      const res = await window.fileMapApi.exportLabelsPdf({
        labels: generatedLabels,
        perPage,
        showCutLines,
        title: labelSource === 'custom' ? 'Cupboard Letter Labels' : 'Cupboard & Drawer Labels',
        suggestedFileName: labelFileName,
      });
      if (res.canceled) return;
      if (res.ok && res.filePath) {
        setSavedPath(res.filePath);
        onNotify(
          `Labels PDF saved (${res.fileCount ?? generatedLabels.length} labels) to ${res.filePath}`
        );
      } else {
        onNotify(res.error ?? 'Failed to generate labels PDF');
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
            Generate Printable PDF
          </DialogTitle>
          <DialogDescription>
            Download A4 alphabetical file lists for cupboard doors, or big cut-out letter
            labels (A, B, C, D...) for cupboards and drawers.
          </DialogDescription>
        </DialogHeader>

        {/* Top Mode Tabs */}
        <div className="mb-4 inline-flex w-full gap-1 rounded-xl bg-slate-200/80 p-1">
          <button
            type="button"
            onClick={() => setTab('directory')}
            className={cn(
              'flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-colors',
              tab === 'directory'
                ? 'bg-card text-foreground shadow-xs'
                : 'text-slate-600 hover:text-foreground'
            )}
          >
            <FileText size={14} />
            File Directory (A–Z)
          </button>
          <button
            type="button"
            onClick={() => setTab('labels')}
            className={cn(
              'flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-colors',
              tab === 'labels'
                ? 'bg-card text-foreground shadow-xs'
                : 'text-slate-600 hover:text-foreground'
            )}
          >
            <Tag size={14} />
            Cupboard / Drawer Labels (A, B, C)
          </button>
        </div>

        <div className="space-y-4">
          {/* LABELS TAB */}
          {tab === 'labels' ? (
            <>
              {/* Source Picker */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setLabelSource('custom')}
                  className={cn(
                    'flex cursor-pointer flex-col items-start gap-0.5 rounded-xl border p-3 text-left transition-colors',
                    labelSource === 'custom'
                      ? 'border-primary bg-primary/5 ring-1 ring-primary/30'
                      : 'border-border bg-card hover:bg-secondary/50'
                  )}
                >
                  <span
                    className={cn(
                      'text-xs font-bold',
                      labelSource === 'custom' ? 'text-primary' : 'text-foreground'
                    )}
                  >
                    Big Letters / Custom
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    Print A, B, C, D or any text
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setLabelSource('places')}
                  disabled={rooms.length === 0}
                  className={cn(
                    'flex cursor-pointer flex-col items-start gap-0.5 rounded-xl border p-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50',
                    labelSource === 'places'
                      ? 'border-primary bg-primary/5 ring-1 ring-primary/30'
                      : 'border-border bg-card hover:bg-secondary/50'
                  )}
                >
                  <span
                    className={cn(
                      'text-xs font-bold',
                      labelSource === 'places' ? 'text-primary' : 'text-foreground'
                    )}
                  >
                    My Cupboards &amp; Drawers
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    Auto-create from saved places
                  </span>
                </button>
              </div>

              {labelSource === 'custom' ? (
                <div className="space-y-3 rounded-xl border border-border bg-slate-50/70 p-3.5">
                  <div>
                    <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                      <label className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Letters / Labels (comma or space separated)
                      </label>
                      <div className="flex flex-wrap gap-1">
                        {LABEL_PRESETS.map((p) => (
                          <button
                            key={p.label}
                            type="button"
                            onClick={() => setCustomInput(p.value)}
                            className="cursor-pointer rounded-md border border-border bg-card px-2 py-0.5 text-[10px] font-semibold text-foreground hover:bg-secondary"
                          >
                            {p.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <Input
                      value={customInput}
                      onChange={(e) => setCustomInput(e.target.value)}
                      placeholder="e.g. A, B, C, D or A B C B"
                      className="bg-card font-semibold"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Optional Subtitle (Room / Cupboard Name)
                    </label>
                    <Input
                      value={customSubtitle}
                      onChange={(e) => setCustomSubtitle(e.target.value)}
                      placeholder="Leave blank for pure big letters (e.g. Accounts Room)"
                      className="bg-card text-xs"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-3 rounded-xl border border-border bg-slate-50/70 p-3.5">
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {(
                      [
                        ['all', 'All Places'],
                        ['room', 'Single Room'],
                        ['location', 'Room → Cupboard'],
                      ] as const
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setScope(id)}
                        className={cn(
                          'cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors',
                          scope === id
                            ? 'border-primary bg-card text-primary shadow-xs'
                            : 'border-border bg-card/60 text-slate-600 hover:text-foreground'
                        )}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  {(scope === 'room' || scope === 'location') && (
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <select
                        value={selectedRoomId}
                        onChange={(e) => {
                          setSelectedRoomId(e.target.value);
                          setSelectedLocationId('');
                        }}
                        className="h-9 w-full rounded-lg border border-input bg-card px-2.5 text-xs text-foreground outline-none focus:ring-2 focus:ring-ring/40"
                      >
                        {rooms.map(({ room }) => (
                          <option key={room.id} value={room.id}>
                            {room.name}
                          </option>
                        ))}
                      </select>

                      {scope === 'location' && (
                        <select
                          value={selectedLocationId}
                          onChange={(e) => setSelectedLocationId(e.target.value)}
                          disabled={roomLocations.length === 0}
                          className="h-9 w-full rounded-lg border border-input bg-card px-2.5 text-xs text-foreground outline-none focus:ring-2 focus:ring-ring/40 disabled:opacity-60"
                        >
                          {roomLocations.length === 0 ? (
                            <option value="">No cupboards inside room</option>
                          ) : (
                            roomLocations.map((c) => (
                              <option key={c.location.id} value={c.location.id}>
                                {'\u00A0'.repeat(c.depth * 3)}
                                {c.depth > 0 ? '↳ ' : ''}
                                {c.location.name}
                              </option>
                            ))
                          )}
                        </select>
                      )}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex gap-1 rounded-lg bg-slate-200/80 p-1">
                      {(
                        [
                          ['letters', 'A, B, C...'],
                          ['code', 'Use Code'],
                          ['name', 'Use Name'],
                        ] as const
                      ).map(([mode, lbl]) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setPlaceBigTextMode(mode)}
                          className={cn(
                            'cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors',
                            placeBigTextMode === mode
                              ? 'bg-card font-semibold text-foreground shadow-xs'
                              : 'text-slate-600 hover:text-foreground'
                          )}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>

                    {scope !== 'location' && (
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-foreground">Include rooms</span>
                        <Switch
                          checked={includeRoomsInLabels}
                          onCheckedChange={setIncludeRoomsInLabels}
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Labels Per Page & Cut Lines */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <div className="mb-1.5 text-xs font-semibold text-foreground">
                    Labels per A4 page
                  </div>
                  <div className="grid grid-cols-5 gap-1">
                    {(
                      [
                        [1, '1', 'Full'],
                        [2, '2', 'Half'],
                        [4, '4', '2×2'],
                        [8, '8', '2×4'],
                        [12, '12', '3×4'],
                      ] as const
                    ).map(([val, num, desc]) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setPerPage(val)}
                        className={cn(
                          'flex cursor-pointer flex-col items-center rounded-lg border py-1.5 transition-colors',
                          perPage === val
                            ? 'border-primary bg-primary/5 text-primary ring-1 ring-primary/30'
                            : 'border-border bg-card text-foreground hover:bg-secondary/50'
                        )}
                      >
                        <span className="text-xs font-bold">{num}</span>
                        <span className="text-[9px] text-muted-foreground">{desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-foreground">Dashed cut lines</span>
                    <Switch checked={showCutLines} onCheckedChange={setShowCutLines} />
                  </div>
                  <div className="text-[10.5px] text-muted-foreground">
                    Prints bold black borders you can cut out &amp; paste on cupboards or
                    drawers.
                  </div>
                </div>
              </div>

              {/* Mini Label Preview */}
              <div className="rounded-xl border border-border bg-slate-50/70 p-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div className="text-xs font-semibold text-foreground">Label Preview</div>
                  <div className="flex items-center gap-1.5">
                    <Badge variant="secondary">
                      {generatedLabels.length}{' '}
                      {generatedLabels.length === 1 ? 'label' : 'labels'}
                    </Badge>
                    <Badge variant="success">
                      {labelPageCount} A4 {labelPageCount === 1 ? 'page' : 'pages'}
                    </Badge>
                  </div>
                </div>

                {generatedLabels.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-slate-300 bg-white p-4 text-center text-xs text-muted-foreground">
                    Type letters like <strong>A, B, C, D</strong> or select your cupboards
                    &amp; drawers to preview labels.
                  </div>
                ) : (
                  <div className="grid max-h-40 grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-4">
                    {generatedLabels.slice(0, 12).map((lbl, idx) => (
                      <div
                        key={`${lbl.mainText}-${idx}`}
                        className={cn(
                          'rounded-lg bg-white p-1',
                          showCutLines && 'border border-dashed border-slate-400'
                        )}
                      >
                        <div className="flex flex-col overflow-hidden rounded-md border-2 border-slate-900 bg-white text-center">
                          <div className="flex h-12 items-center justify-center px-1 text-2xl font-black text-slate-900">
                            <span className="truncate">{lbl.mainText}</span>
                          </div>
                          {(lbl.title || lbl.subtitle) && (
                            <div className="border-t border-slate-900 bg-slate-100 px-1.5 py-1">
                              {lbl.title && (
                                <div className="truncate text-[10px] font-bold text-slate-900">
                                  {lbl.title}
                                </div>
                              )}
                              {lbl.subtitle && (
                                <div className="truncate text-[8.5px] font-semibold uppercase text-slate-600">
                                  {lbl.subtitle}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                    {generatedLabels.length > 12 && (
                      <div className="flex items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white p-2 text-xs font-semibold text-muted-foreground">
                        +{generatedLabels.length - 12} more
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          ) : (
            /* FILE DIRECTORY TAB */
            <>
              {/* Scope Selector */}
              <div>
                <div className="mb-2 text-xs font-semibold text-foreground">
                  What to include
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {(
                    [
                      {
                        id: 'all',
                        label: 'Whole Office',
                        desc: 'All rooms & cupboards',
                        icon: <FolderTree size={16} />,
                      },
                      {
                        id: 'room',
                        label: 'Single Room',
                        desc: 'One room & inside',
                        icon: <MapPin size={16} />,
                      },
                      {
                        id: 'location',
                        label: 'Room → Cupboard',
                        desc: 'Specific cupboard/rack',
                        icon: <FileText size={16} />,
                      },
                    ] as const
                  ).map((item) => {
                    const active = scope === item.id;
                    const disabled = item.id !== 'all' && rooms.length === 0;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={disabled}
                        onClick={() => setScope(item.id)}
                        className={cn(
                          'flex cursor-pointer flex-col items-start gap-1 rounded-xl border p-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50',
                          active
                            ? 'border-primary bg-primary/5 ring-1 ring-primary/30'
                            : 'border-border bg-card hover:bg-secondary/50'
                        )}
                      >
                        <span
                          className={cn(
                            'flex items-center gap-1.5 text-xs font-bold',
                            active ? 'text-primary' : 'text-foreground'
                          )}
                        >
                          {item.icon}
                          {item.label}
                        </span>
                        <span className="text-[11px] text-muted-foreground">
                          {item.desc}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Room / Cupboard Dropdowns */}
              {(scope === 'room' || scope === 'location') && (
                <div className="grid grid-cols-1 gap-3 rounded-xl border border-border bg-slate-50/70 p-3.5 sm:grid-cols-2">
                  <div className={cn(scope === 'room' && 'sm:col-span-2')}>
                    <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Room
                    </label>
                    <select
                      value={selectedRoomId}
                      onChange={(e) => {
                        setSelectedRoomId(e.target.value);
                        setSelectedLocationId('');
                      }}
                      className="h-9 w-full rounded-lg border border-input bg-card px-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring/40"
                    >
                      {rooms.length === 0 ? (
                        <option value="">No rooms created yet</option>
                      ) : (
                        rooms.map(({ room, totalFiles }) => (
                          <option key={room.id} value={room.id}>
                            {room.name} ({totalFiles}{' '}
                            {totalFiles === 1 ? 'file' : 'files'})
                          </option>
                        ))
                      )}
                    </select>
                  </div>

                  {scope === 'location' && (
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Cupboard / Place inside Room
                      </label>
                      <select
                        value={selectedLocationId}
                        onChange={(e) => setSelectedLocationId(e.target.value)}
                        disabled={roomLocations.length === 0}
                        className="h-9 w-full rounded-lg border border-input bg-card px-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring/40 disabled:opacity-60"
                      >
                        {roomLocations.length === 0 ? (
                          <option value="">No cupboards/places inside this room</option>
                        ) : (
                          roomLocations.map((choice) => (
                            <option key={choice.location.id} value={choice.location.id}>
                              {'\u00A0'.repeat(choice.depth * 3)}
                              {choice.depth > 0 ? '↳ ' : ''}
                              {choice.location.name} ({choice.totalFiles}{' '}
                              {choice.totalFiles === 1 ? 'file' : 'files'})
                            </option>
                          ))
                        )}
                      </select>
                    </div>
                  )}
                </div>
              )}

              {/* Sort & Formatting Options */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <div className="mb-1.5 text-xs font-semibold text-foreground">
                    Sort files inside each place
                  </div>
                  <div className="inline-flex w-full gap-1 rounded-lg bg-slate-200/80 p-1">
                    <button
                      type="button"
                      onClick={() => setSortBy('title')}
                      className={cn(
                        'flex-1 cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors',
                        sortBy === 'title'
                          ? 'bg-card font-semibold text-foreground shadow-xs'
                          : 'text-slate-600 hover:text-foreground'
                      )}
                    >
                      File Name (A–Z)
                    </button>
                    <button
                      type="button"
                      onClick={() => setSortBy('fileCode')}
                      className={cn(
                        'flex-1 cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors',
                        sortBy === 'fileCode'
                          ? 'bg-card font-semibold text-foreground shadow-xs'
                          : 'text-slate-600 hover:text-foreground'
                      )}
                    >
                      File No. (A–Z)
                    </button>
                  </div>
                </div>

                <div className="flex flex-col justify-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5">
                  {sortBy === 'title' && (
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="text-foreground">A–Z letter section headers</span>
                      <Switch
                        checked={groupByLetter}
                        onCheckedChange={setGroupByLetter}
                      />
                    </div>
                  )}
                  {scope !== 'location' && (
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="text-foreground">
                        New page per cupboard (door sheet)
                      </span>
                      <Switch
                        checked={pageBreakPerCupboard}
                        onCheckedChange={(checked) => {
                          setPageBreakPerCupboard(checked);
                          if (checked) setPageBreakPerRoom(false);
                        }}
                      />
                    </div>
                  )}
                  {scope === 'all' && !pageBreakPerCupboard && (
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="text-foreground">New page per room</span>
                      <Switch
                        checked={pageBreakPerRoom}
                        onCheckedChange={setPageBreakPerRoom}
                      />
                    </div>
                  )}
                  {scope === 'all' && (
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="text-foreground">Include unassigned files</span>
                      <Switch
                        checked={includeUnassigned}
                        onCheckedChange={setIncludeUnassigned}
                      />
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-foreground">Include empty rooms / places</span>
                    <Switch checked={includeEmpty} onCheckedChange={setIncludeEmpty} />
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] text-slate-600">
                <strong>Print tip:</strong> High-contrast A4 layout designed for pasting
                inside or outside cupboard doors. Works cleanly on both B&amp;W and color
                printers.
              </div>

              {/* Live Alphabetical Preview */}
              <div className="rounded-xl border border-border bg-slate-50/70 p-3">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-semibold text-foreground">
                    PDF Preview (Alphabetical Order)
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge variant="secondary">
                      {plan.totalRooms} {plan.totalRooms === 1 ? 'room' : 'rooms'}
                    </Badge>
                    <Badge variant="secondary">
                      {plan.totalLocations}{' '}
                      {plan.totalLocations === 1 ? 'place' : 'places'}
                    </Badge>
                    <Badge variant="success">
                      {plan.totalFiles} {plan.totalFiles === 1 ? 'file' : 'files'}
                    </Badge>
                  </div>
                </div>

                {plan.sections.length === 0 && plan.unassignedFiles.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-slate-300 bg-white p-4 text-center text-xs text-muted-foreground">
                    No files match this selection. Enable &ldquo;Include empty rooms /
                    places&rdquo; or pick another room/cupboard.
                  </div>
                ) : (
                  <div className="max-h-36 space-y-2 overflow-y-auto pr-1 text-xs">
                    {plan.sections.map((section) => (
                      <div
                        key={section.room.id}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-2"
                      >
                        <div className="flex items-center justify-between gap-2 font-bold text-foreground">
                          <span className="flex items-center gap-1.5">
                            <span
                              className="h-2.5 w-2.5 rounded-full"
                              style={{ backgroundColor: section.room.color || '#4f46e5' }}
                            />
                            {section.room.name}
                          </span>
                          <span className="text-[11px] font-semibold text-muted-foreground">
                            {section.totalFiles}{' '}
                            {section.totalFiles === 1 ? 'file' : 'files'}
                          </span>
                        </div>
                        {section.blocks.length > 0 && (
                          <div className="mt-1.5 space-y-1 pl-4">
                            {section.blocks.map((block) => (
                              <div
                                key={`${section.room.id}-${block.location.id}`}
                                className="flex items-center justify-between gap-2 text-[11px] text-slate-600"
                              >
                                <span className="flex min-w-0 items-center gap-1 truncate">
                                  <ChevronRight
                                    size={11}
                                    className="shrink-0 text-slate-400"
                                  />
                                  <span className="truncate font-medium text-slate-700">
                                    {block.isRoomDirect
                                      ? `Directly in ${section.room.name}`
                                      : block.relativePath}
                                  </span>
                                  <span className="shrink-0 text-[10px] text-slate-400">
                                    ({LOCATION_TYPE_LABEL[block.location.type]})
                                  </span>
                                </span>
                                <span className="shrink-0 font-semibold text-slate-500">
                                  {block.files.length}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}

                    {plan.unassignedFiles.length > 0 && (
                      <div className="flex items-center justify-between rounded-lg border border-dashed border-slate-300 bg-white px-3 py-2 font-semibold text-slate-600">
                        <span>Unassigned Files (Not Placed)</span>
                        <span className="text-[11px]">
                          {plan.unassignedFiles.length} files
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          )}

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

          {/* Footer Actions */}
          <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
            <span className="truncate text-[11px] text-muted-foreground">
              File:{' '}
              <code>{tab === 'directory' ? plan.suggestedFileName : labelFileName}</code>
            </span>
            <div className="flex items-center gap-2">
              <Button type="button" variant="outline" size="sm" onClick={onClose}>
                Close
              </Button>
              <Button
                type="button"
                size="sm"
                disabled={tab === 'directory' ? !canExportDirectory : !canExportLabels}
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
                    {tab === 'directory' ? 'Download PDF' : 'Download Labels PDF'}
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
