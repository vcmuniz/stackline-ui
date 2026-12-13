import React, { useEffect, useRef, useState } from 'react';
import { Monitor, RotateCw, Smartphone, Tablet } from 'lucide-react';
import { SegmentedControl, useTheme } from '../lib';

export type ViewportDevice = 'desktop' | 'tablet' | 'mobile';

export interface ViewportControlsProps {
  device: ViewportDevice;
  onChange: (device: ViewportDevice) => void;
}

export function ViewportControls({ device, onChange }: ViewportControlsProps) {
  return (
    <SegmentedControl
      size="sm"
      value={device}
      onChange={(v) => onChange(v as ViewportDevice)}
      options={[
        { value: 'desktop', label: 'Desktop', icon: <Monitor className="h-3.5 w-3.5" /> },
        { value: 'tablet', label: 'Tablet', icon: <Tablet className="h-3.5 w-3.5" /> },
        { value: 'mobile', label: 'Mobile', icon: <Smartphone className="h-3.5 w-3.5" /> },
      ]}
    />
  );
}

export interface ResponsivePreviewFrameProps {
  device: ViewportDevice;
  previewPath: string;
  title: string;
  children: React.ReactNode;
}

export function ResponsivePreviewFrame({
  device,
  previewPath,
  title,
  children,
}: ResponsivePreviewFrameProps) {
  const { theme } = useTheme();
  const [landscape, setLandscape] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    setLandscape(false);
  }, [device]);

  const syncIframeTheme = () => {
    try {
      iframeRef.current?.contentWindow?.postMessage(
        { type: 'VERTICE_THEME_SYNC', theme },
        '*'
      );
    } catch {
      // Ignore cross-frame error
    }
  };

  useEffect(() => {
    syncIframeTheme();
  }, [theme]);

  if (device === 'desktop') {
    return <>{children}</>;
  }

  const width =
    device === 'mobile' ? (landscape ? 667 : 390) : landscape ? 1024 : 768;
  const height =
    device === 'mobile' ? (landscape ? 390 : 760) : landscape ? 720 : 820;

  return (
    <div className="flex flex-col items-center gap-4 p-4 sm:p-6 rounded-[var(--ui-radius-xl)] border border-[var(--ui-border)] bg-[var(--ui-surface-subtle)] overflow-x-auto">
      <div className="w-full flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--ui-text-muted)]">
        <span className="font-mono tabular-nums">
          Viewport real: {width} × {height} px ({device === 'mobile' ? 'Smartphone' : 'Tablet'})
        </span>
        <button
          type="button"
          onClick={() => setLandscape((v) => !v)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[var(--ui-radius-sm)] border border-[var(--ui-border)] bg-[var(--ui-surface)] text-[var(--ui-text-secondary)] hover:text-[var(--ui-text)] transition-colors"
        >
          <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{landscape ? 'Modo Retrato' : 'Girar Tela'}</span>
        </button>
      </div>

      <div
        style={{ width: `${width}px`, maxWidth: '100%' }}
        className="rounded-[24px] border-[6px] border-slate-800 dark:border-slate-700 bg-[var(--ui-bg)] shadow-[var(--ui-shadow-md)] overflow-hidden transition-all duration-200"
      >
        <div className="h-6 bg-slate-800 dark:bg-slate-700 flex items-center justify-center">
          <span className="h-1.5 w-14 rounded-full bg-slate-600" aria-hidden="true" />
        </div>
        <iframe
          ref={iframeRef}
          data-vertice-preview="true"
          src={previewPath}
          title={`Pré-visualização ${device}: ${title}`}
          onLoad={syncIframeTheme}
          style={{ height: `${height}px` }}
          className="w-full border-0 bg-[var(--ui-bg)] block"
        />
      </div>
    </div>
  );
}
