import React, { useMemo, useState } from 'react';
import { ArrowRight, LayoutGrid, Search } from 'lucide-react';
import { Card, Input } from '../lib';
import { ComponentDocLayout } from './docs/DocPrimitives';
import { COMPONENT_DOCS, DOC_CATEGORIES } from './docs/registry';

export function ComponentCatalog() {
  const [activeId, setActiveId] = useState<string>('overview');
  const [query, setQuery] = useState('');

  const filteredDocs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMPONENT_DOCS;
    return COMPONENT_DOCS.filter(
      (doc) =>
        doc.name.toLowerCase().includes(q) ||
        doc.category.toLowerCase().includes(q) ||
        doc.summary.toLowerCase().includes(q)
    );
  }, [query]);

  const activeIndex = COMPONENT_DOCS.findIndex((d) => d.id === activeId);
  const activeDoc = activeIndex >= 0 ? COMPONENT_DOCS[activeIndex] : null;
  const prevDoc = activeIndex > 0 ? COMPONENT_DOCS[activeIndex - 1] : undefined;
  const nextDoc =
    activeIndex >= 0 && activeIndex < COMPONENT_DOCS.length - 1
      ? COMPONENT_DOCS[activeIndex + 1]
      : undefined;

  const navigateTo = (id: string) => {
    setActiveId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 items-start">
      {/* Menu Lateral por Página Individual */}
      <aside className="lg:sticky lg:top-20 flex flex-col gap-4">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          clearable
          onClear={() => setQuery('')}
          placeholder="Buscar componente..."
          leftAddon={<Search className="h-4 w-4" />}
          size="sm"
        />

        <nav
          aria-label="Índice de páginas de componentes"
          className="flex flex-col gap-4 max-h-[calc(100vh-180px)] overflow-y-auto pr-1"
        >
          <button
            type="button"
            onClick={() => navigateTo('overview')}
            className={`flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-[var(--ui-radius-md)] text-left transition-colors ${
              activeId === 'overview'
                ? 'bg-[var(--ui-primary-soft)] text-[var(--ui-primary)] font-semibold'
                : 'text-[var(--ui-text-secondary)] hover:bg-[var(--ui-surface-subtle)]'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Índice Geral ({COMPONENT_DOCS.length} páginas)</span>
          </button>

          {DOC_CATEGORIES.map((cat) => {
            const items = filteredDocs.filter((d) => d.category === cat);
            if (items.length === 0) return null;
            return (
              <div key={cat} className="flex flex-col gap-1">
                <div className="px-3 py-1 text-[11px] font-semibold text-[var(--ui-text-muted)]">
                  {cat}
                </div>
                {items.map((doc) => {
                  const isActive = doc.id === activeId;
                  return (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => navigateTo(doc.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-[var(--ui-radius-md)] text-left truncate transition-colors ${
                        isActive
                          ? 'bg-[var(--ui-primary-soft)] text-[var(--ui-primary)] font-semibold'
                          : 'text-[var(--ui-text-secondary)] hover:bg-[var(--ui-surface-subtle)] hover:text-[var(--ui-text)]'
                      }`}
                    >
                      {doc.name}
                    </button>
                  );
                })}
              </div>
            );
          })}

          {filteredDocs.length === 0 && (
            <p className="px-3 text-xs text-[var(--ui-text-muted)]">
              Nenhum componente encontrado para “{query}”.
            </p>
          )}
        </nav>
      </aside>

      {/* Conteúdo: Índice Geral ou Página Individual do Componente */}
      <div className="min-w-0">
        {!activeDoc ? (
          <div className="flex flex-col gap-8">
            <div className="pb-5 border-b border-[var(--ui-border)]">
              <h2 className="text-2xl font-bold text-[var(--ui-text)] tracking-tight">
                Índice de Componentes ({COMPONENT_DOCS.length} páginas individuais)
              </h2>
              <p className="text-sm text-[var(--ui-text-muted)] mt-1">
                Selecione qualquer componente para abrir sua página dedicada com todas as variantes, cores, estados, código TSX e tabela de propriedades.
              </p>
            </div>

            {DOC_CATEGORIES.map((cat) => {
              const items = filteredDocs.filter((d) => d.category === cat);
              if (items.length === 0) return null;
              return (
                <section key={cat} className="flex flex-col gap-3">
                  <h3 className="text-sm font-semibold text-[var(--ui-text-secondary)]">
                    {cat} · {items.length} {items.length === 1 ? 'página' : 'páginas'}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {items.map((doc) => (
                      <Card
                        key={doc.id}
                        padding="md"
                        interactive
                        onClick={() => navigateTo(doc.id)}
                        className="flex flex-col justify-between gap-4 group"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="text-sm font-semibold text-[var(--ui-text)] group-hover:text-[var(--ui-primary)] transition-colors">
                              {doc.name}
                            </h4>
                            <ArrowRight
                              className="h-3.5 w-3.5 text-[var(--ui-text-muted)] group-hover:text-[var(--ui-primary)] group-hover:translate-x-0.5 transition-all shrink-0"
                              aria-hidden="true"
                            />
                          </div>
                          <p className="text-xs text-[var(--ui-text-muted)] mt-1.5 leading-relaxed">
                            {doc.summary}
                          </p>
                        </div>
                        <div className="text-[11px] font-mono text-[var(--ui-text-secondary)] truncate pt-2 border-t border-[var(--ui-border)]">
                          {doc.propsList.length} props documentadas
                        </div>
                      </Card>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <ComponentDocLayout
            docId={activeDoc.id}
            title={activeDoc.name}
            category={activeDoc.category}
            description={activeDoc.summary}
            importStatement={activeDoc.importStatement}
            onGoOverview={() => navigateTo('overview')}
            prev={prevDoc ? { id: prevDoc.id, name: prevDoc.name } : undefined}
            next={nextDoc ? { id: nextDoc.id, name: nextDoc.name } : undefined}
            onNavigate={navigateTo}
            propsList={activeDoc.propsList}
          >
            {activeDoc.render()}
          </ComponentDocLayout>
        )}
      </div>
    </div>
  );
}
