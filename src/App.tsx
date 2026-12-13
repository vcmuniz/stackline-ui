import React, { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import {
  Button,
  THEME_PRESETS,
  ThemeProvider,
  ToastProvider,
  useTheme,
} from './lib';
import { ComponentCatalog } from './studio/ComponentCatalog';
import { PropsTable } from './studio/docs/DocPrimitives';
import { COMPONENT_DOCS } from './studio/docs/registry';
import { ThemeWorkshop } from './studio/ThemeWorkshop';
import { ViteBuildGuide } from './studio/ViteBuildGuide';
import { AgencyProductLandingPage } from './templates/AgencyProductLandingPage';
import { AuthSettingsStarter } from './templates/AuthSettingsStarter';
import { CorporateFinanceDashboard } from './templates/CorporateFinanceDashboard';
import { CorporateLandingPage } from './templates/CorporateLandingPage';
import { CrmAdminDashboard } from './templates/CrmAdminDashboard';
import { TemplatesGallery } from './templates/TemplatesGallery';

type SectionKey = 'components' | 'templates' | 'theme' | 'build';

function IsolatedPreview({ kind, id }: { kind: string; id: string }) {
  if (kind === 'template') {
    const map: Record<string, React.ReactNode> = {
      'finance-dash': <CorporateFinanceDashboard />,
      'crm-dash': <CrmAdminDashboard />,
      'corp-landing': <CorporateLandingPage />,
      'agency-landing': <AgencyProductLandingPage />,
      'auth-starter': <AuthSettingsStarter />,
    };
    return (
      <div className="min-h-screen bg-[var(--ui-bg)] text-[var(--ui-text)]">
        {map[id] || <CorporateFinanceDashboard />}
      </div>
    );
  }

  if (kind === 'component') {
    const doc = COMPONENT_DOCS.find((d) => d.id === id) || COMPONENT_DOCS[0];
    return (
      <div className="min-h-screen bg-[var(--ui-bg)] text-[var(--ui-text)] p-4 flex flex-col gap-6">
        <div className="pb-4 border-b border-[var(--ui-border)]">
          <div className="text-xs font-medium text-[var(--ui-text-muted)]">{doc.category}</div>
          <h1 className="text-xl font-bold text-[var(--ui-text)] mt-0.5">{doc.name}</h1>
          <p className="text-xs text-[var(--ui-text-secondary)] mt-1 leading-relaxed">
            {doc.summary}
          </p>
        </div>
        <div className="flex flex-col gap-6">{doc.render()}</div>
        {doc.propsList.length > 0 && (
          <div className="flex flex-col gap-2 pt-2">
            <h2 className="text-base font-semibold text-[var(--ui-text)]">API &amp; Propriedades</h2>
            <PropsTable rows={doc.propsList} />
          </div>
        )}
      </div>
    );
  }

  return null;
}

function StudioShell() {
  const [section, setSection] = useState<SectionKey>('components');
  const { theme, toggleMode, setPreset } = useTheme();

  const navLinks: { id: SectionKey; label: string }[] = [
    { id: 'components', label: 'Componentes' },
    { id: 'templates', label: 'Templates' },
    { id: 'theme', label: 'Tema & CSS' },
    { id: 'build', label: 'Compilar Vite' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--ui-bg)] text-[var(--ui-text)]">
      {/* Top Bar Contract: exatamente 3 zonas */}
      <header className="sticky top-0 z-40 bg-[var(--ui-surface)]/95 backdrop-blur-sm border-b border-[var(--ui-border)]">
        <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              setSection('components');
            }}
            className="text-lg font-bold tracking-tight text-[var(--ui-text)] whitespace-nowrap shrink-0 font-display"
          >
            Vértice UI
          </a>

          <nav aria-label="Navegação principal" className="flex items-center gap-6 overflow-x-auto">
            {navLinks.map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-[var(--ui-ring)] ${
                    active
                      ? 'border-[var(--ui-primary)] text-[var(--ui-text)]'
                      : 'border-transparent text-[var(--ui-text-muted)] hover:text-[var(--ui-text)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="shrink-0">
            <Button
              size="sm"
              variant="outline"
              color="neutral"
              leftIcon={theme.mode === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              onClick={toggleMode}
              aria-label={theme.mode === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            >
              {theme.mode === 'dark' ? 'Modo Claro' : 'Modo Escuro'}
            </Button>
          </div>
        </div>
      </header>

      {/* Faixa de Apresentação + Seletor Rápido de Cores */}
      <div className="bg-[var(--ui-surface)] border-b border-[var(--ui-border)]">
        <div className="max-w-[1400px] mx-auto px-6 py-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[var(--ui-text-muted)]">
              React 19 · Tailwind CSS v4 · Acessível · Variáveis CSS · Vite Library Build
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-[var(--ui-text)] tracking-tight mt-2 [text-wrap:balance]">
              {section === 'components' && 'Componentes acessíveis com tema dinâmico em Tailwind CSS'}
              {section === 'templates' && 'Templates prontos para painéis corporativos e landing pages'}
              {section === 'theme' && 'Personalize cores, bordas e modo escuro via variáveis CSS'}
              {section === 'build' && 'Empacote e distribua sua própria biblioteca com Vite'}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <span className="text-xs font-medium text-[var(--ui-text-muted)]">
              Cor do tema:
            </span>
            <div className="flex items-center gap-1.5" role="group" aria-label="Paletas rápidas de cor">
              {THEME_PRESETS.map((preset) => {
                const active = theme.presetId === preset.id;
                const swatch = theme.mode === 'dark' ? preset.primaryDark : preset.primaryLight;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    title={preset.name}
                    aria-label={`Aplicar paleta ${preset.name}`}
                    aria-pressed={active}
                    onClick={() => setPreset(preset.id)}
                    style={{ backgroundColor: swatch }}
                    className={`h-6 w-6 rounded-full border transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-ring)] ${
                      active
                        ? 'scale-110 ring-2 ring-offset-2 ring-[var(--ui-text)] ring-offset-[var(--ui-surface)] border-transparent'
                        : 'border-black/15 hover:scale-105'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1 max-w-[1400px] w-full mx-auto px-6 py-8">
        {section === 'components' && <ComponentCatalog />}
        {section === 'templates' && <TemplatesGallery />}
        {section === 'theme' && <ThemeWorkshop />}
        {section === 'build' && <ViteBuildGuide />}
      </main>

      <footer className="border-t border-[var(--ui-border)] bg-[var(--ui-surface)] mt-12">
        <div className="max-w-[1400px] mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--ui-text-muted)]">
          <span>Vértice UI — Biblioteca de Componentes &amp; Templates para Vite</span>
          <span>Código fonte editável em src/lib/ e src/templates/</span>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  const params =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const isPreview = params?.get('preview') === '1';
  const kind = params?.get('kind') || '';
  const id = params?.get('id') || '';

  return (
    <ThemeProvider>
      <ToastProvider>
        {isPreview ? <IsolatedPreview kind={kind} id={id} /> : <StudioShell />}
      </ToastProvider>
    </ThemeProvider>
  );
}
