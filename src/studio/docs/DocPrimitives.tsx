import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Code2, Eye } from 'lucide-react';
import { Breadcrumb, Button, Card } from '../../lib';
import { CodeBlock } from '../CodeBlock';
import {
  ResponsivePreviewFrame,
  ViewportControls,
  type ViewportDevice,
} from '../ResponsivePreviewFrame';

export interface PropRow {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
}

export interface ComponentDocLayoutProps {
  docId: string;
  title: string;
  category: string;
  description: string;
  importStatement: string;
  onGoOverview: () => void;
  prev?: { id: string; name: string };
  next?: { id: string; name: string };
  onNavigate: (id: string) => void;
  children: React.ReactNode;
  propsList?: PropRow[];
}

export function ComponentDocLayout({
  docId,
  title,
  category,
  description,
  importStatement,
  onGoOverview,
  prev,
  next,
  onNavigate,
  children,
  propsList,
}: ComponentDocLayoutProps) {
  const [device, setDevice] = useState<ViewportDevice>('desktop');

  return (
    <article className="flex flex-col gap-8 min-w-0">
      <header className="flex flex-col gap-3 pb-6 border-b border-[var(--ui-border)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumb
            items={[
              { label: 'Componentes', onClick: onGoOverview },
              { label: category, onClick: onGoOverview },
              { label: title },
            ]}
          />
          <ViewportControls device={device} onChange={setDevice} />
        </div>
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ui-text)] tracking-tight">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-[var(--ui-text-secondary)] mt-1.5 leading-relaxed max-w-3xl">
            {description}
          </p>
        </div>
        <CodeBlock title="Importação" code={importStatement} className="mt-1" />
      </header>

      <ResponsivePreviewFrame
        device={device}
        previewPath={`/?preview=1&kind=component&id=${docId}`}
        title={title}
      >
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-8">{children}</div>

          {propsList && propsList.length > 0 && (
            <section className="flex flex-col gap-3 pt-4">
              <div>
                <h3 className="text-lg font-semibold text-[var(--ui-text)]">
                  API &amp; Propriedades
                </h3>
                <p className="text-xs text-[var(--ui-text-muted)] mt-0.5">
                  Todas as props aceitas pelo componente e seus valores padrão.
                </p>
              </div>
              <PropsTable rows={propsList} />
            </section>
          )}
        </div>
      </ResponsivePreviewFrame>

      {(prev || next) && (
        <nav
          aria-label="Navegação entre componentes"
          className="pt-6 border-t border-[var(--ui-border)] flex items-center justify-between gap-4"
        >
          {prev ? (
            <Button
              variant="outline"
              color="neutral"
              size="sm"
              leftIcon={<ChevronLeft className="h-4 w-4" />}
              onClick={() => onNavigate(prev.id)}
            >
              {prev.name}
            </Button>
          ) : (
            <div />
          )}
          {next && (
            <Button
              variant="outline"
              color="neutral"
              size="sm"
              rightIcon={<ChevronRight className="h-4 w-4" />}
              onClick={() => onNavigate(next.id)}
            >
              {next.name}
            </Button>
          )}
        </nav>
      )}
    </article>
  );
}

export interface DocSectionProps {
  title: string;
  description?: string;
  code: string;
  children: React.ReactNode;
}

export function DocSection({ title, description, code, children }: DocSectionProps) {
  const [showCode, setShowCode] = useState(false);

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-[var(--ui-text)]">{title}</h3>
          {description && (
            <p className="text-xs text-[var(--ui-text-muted)] mt-0.5">{description}</p>
          )}
        </div>
        <button
          type="button"
          onClick={() => setShowCode((v) => !v)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-[var(--ui-radius-sm)] border border-[var(--ui-border)] bg-[var(--ui-surface)] text-[var(--ui-text-secondary)] hover:text-[var(--ui-text)] hover:border-[var(--ui-border-strong)] transition-colors whitespace-nowrap shrink-0"
        >
          {showCode ? (
            <>
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ocultar Código</span>
            </>
          ) : (
            <>
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ver Código</span>
            </>
          )}
        </button>
      </div>

      <Card padding="lg" className="flex flex-col gap-4">
        <div>{children}</div>
      </Card>

      {showCode && <CodeBlock title={title} code={code} />}
    </section>
  );
}

export function PropsTable({ rows }: { rows: PropRow[] }) {
  return (
    <div className="border border-[var(--ui-border)] rounded-[var(--ui-radius-lg)] overflow-hidden bg-[var(--ui-surface)]">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[var(--ui-surface-subtle)] border-b border-[var(--ui-border)] text-xs font-semibold text-[var(--ui-text-secondary)]">
              <th className="px-4 py-2.5">Propriedade</th>
              <th className="px-4 py-2.5">Tipo</th>
              <th className="px-4 py-2.5">Padrão</th>
              <th className="px-4 py-2.5">Descrição</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--ui-border)] text-xs">
            {rows.map((r) => (
              <tr key={r.name} className="hover:bg-[var(--ui-surface-subtle)]/50">
                <td className="px-4 py-3 font-mono font-semibold text-[var(--ui-primary)] whitespace-nowrap">
                  {r.name}
                </td>
                <td className="px-4 py-3 font-mono text-[var(--ui-text-secondary)]">
                  {r.type}
                </td>
                <td className="px-4 py-3 font-mono text-[var(--ui-text-muted)] whitespace-nowrap">
                  {r.defaultValue || '—'}
                </td>
                <td className="px-4 py-3 text-[var(--ui-text-secondary)] leading-relaxed">
                  {r.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
