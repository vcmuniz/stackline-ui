import React, { useState } from 'react';
import { Code2, Eye, Maximize2, Minimize2 } from 'lucide-react';
import { Button, Card, SegmentedControl } from '../lib';
import { CodeBlock } from '../studio/CodeBlock';
import {
  ResponsivePreviewFrame,
  ViewportControls,
  type ViewportDevice,
} from '../studio/ResponsivePreviewFrame';
import { AgencyProductLandingPage } from './AgencyProductLandingPage';
import { AuthSettingsStarter } from './AuthSettingsStarter';
import { CorporateFinanceDashboard } from './CorporateFinanceDashboard';
import { CorporateLandingPage } from './CorporateLandingPage';
import { CrmAdminDashboard } from './CrmAdminDashboard';

type TemplateId = 'finance-dash' | 'crm-dash' | 'corp-landing' | 'agency-landing' | 'auth-starter';

interface TemplateMeta {
  id: TemplateId;
  category: 'Dashboard' | 'Landing Page' | 'Starter Kit';
  title: string;
  description: string;
  filePath: string;
  snippet: string;
  render: () => React.ReactNode;
}

const TEMPLATES: TemplateMeta[] = [
  {
    id: 'finance-dash',
    category: 'Dashboard',
    title: 'Painel Financeiro Corporativo',
    description: 'Sidebar fixa, breadcrumbs, 4 KPIs com tabular-nums, gráfico comparativo, DataTable com Drawer de inspeção e Modal de lançamento.',
    filePath: 'src/templates/CorporateFinanceDashboard.tsx',
    render: () => <CorporateFinanceDashboard />,
    snippet: `import { ThemeProvider, ToastProvider } from './lib';
import { CorporateFinanceDashboard } from './templates/CorporateFinanceDashboard';

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <CorporateFinanceDashboard />
      </ToastProvider>
    </ThemeProvider>
  );
}`,
  },
  {
    id: 'crm-dash',
    category: 'Dashboard',
    title: 'Painel CRM & Gestão de Contas',
    description: 'Tabela administrativa com seleção múltipla, barra de ações em lote, filtro segmentado, skeleton loading e modal de criação.',
    filePath: 'src/templates/CrmAdminDashboard.tsx',
    render: () => <CrmAdminDashboard />,
    snippet: `import { CrmAdminDashboard } from './templates/CrmAdminDashboard';

export function ClientesPage() {
  return <CrmAdminDashboard />;
}`,
  },
  {
    id: 'corp-landing',
    category: 'Landing Page',
    title: 'Landing Page Corporativa B2B',
    description: 'Cabeçalho em 3 zonas, hero com imagem 16:9, grade bento de capacidades numeradas, provas quantificadas e formulário validado.',
    filePath: 'src/templates/CorporateLandingPage.tsx',
    render: () => <CorporateLandingPage />,
    snippet: `import { CorporateLandingPage } from './templates/CorporateLandingPage';

export function HomePage() {
  return <CorporateLandingPage />;
}`,
  },
  {
    id: 'agency-landing',
    category: 'Landing Page',
    title: 'Landing Page de Estúdio & Planos',
    description: 'Layout editorial, seletor mensal/anual na matriz de preços, FAQ em Accordion e Drawer de agendamento.',
    filePath: 'src/templates/AgencyProductLandingPage.tsx',
    render: () => <AgencyProductLandingPage />,
    snippet: `import { AgencyProductLandingPage } from './templates/AgencyProductLandingPage';

export function StudioSite() {
  return <AgencyProductLandingPage />;
}`,
  },
  {
    id: 'auth-starter',
    category: 'Starter Kit',
    title: 'Login & Configurações de Conta',
    description: 'Fluxo completo de autenticação split-screen com validação + workspace de configurações em abas sincronizado com o modo escuro.',
    filePath: 'src/templates/AuthSettingsStarter.tsx',
    render: () => <AuthSettingsStarter />,
    snippet: `import { AuthSettingsStarter } from './templates/AuthSettingsStarter';

export function AccountFlow() {
  return <AuthSettingsStarter />;
}`,
  },
];

export function TemplatesGallery() {
  const [activeId, setActiveId] = useState<TemplateId>('finance-dash');
  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview');
  const [device, setDevice] = useState<ViewportDevice>('desktop');
  const [fullscreen, setFullscreen] = useState(false);

  const active = TEMPLATES.find((t) => t.id === activeId) || TEMPLATES[0];

  return (
    <div className="flex flex-col gap-6">
      {/* Seletor de Templates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {TEMPLATES.map((tpl) => {
          const isSelected = tpl.id === activeId;
          return (
            <button
              key={tpl.id}
              type="button"
              onClick={() => setActiveId(tpl.id)}
              className={`p-4 rounded-[var(--ui-radius-lg)] border text-left transition-all flex flex-col justify-between gap-2 ${
                isSelected
                  ? 'border-[var(--ui-primary)] bg-[var(--ui-primary-soft)]'
                  : 'border-[var(--ui-border)] bg-[var(--ui-surface)] hover:border-[var(--ui-border-strong)]'
              }`}
            >
              <span className="text-[11px] font-medium text-[var(--ui-text-muted)]">
                {tpl.category}
              </span>
              <span className="text-sm font-semibold text-[var(--ui-text)] leading-snug">
                {tpl.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Barra de Controle do Template Ativo */}
      <Card padding="sm" className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="text-sm font-semibold text-[var(--ui-text)]">{active.title}</div>
          <div className="text-xs text-[var(--ui-text-muted)] truncate">{active.description}</div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {viewMode === 'preview' && (
            <ViewportControls device={device} onChange={setDevice} />
          )}

          <SegmentedControl
            size="sm"
            value={viewMode}
            onChange={(v) => setViewMode(v as 'preview' | 'code')}
            options={[
              { value: 'preview', label: 'Prévia Viva', icon: <Eye className="h-3.5 w-3.5" /> },
              { value: 'code', label: 'Código TSX', icon: <Code2 className="h-3.5 w-3.5" /> },
            ]}
          />
          <Button
            size="sm"
            variant="outline"
            color="neutral"
            leftIcon={fullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            onClick={() => setFullscreen((f) => !f)}
          >
            {fullscreen ? 'Reduzir' : 'Expandir'}
          </Button>
        </div>
      </Card>

      {/* Área de Renderização ou Código */}
      {viewMode === 'code' ? (
        <div className="flex flex-col gap-3">
          <p className="text-xs text-[var(--ui-text-muted)]">
            Arquivo fonte completo editável em <code className="font-mono text-[var(--ui-text)]">{active.filePath}</code>. Importe diretamente no seu app Vite:
          </p>
          <CodeBlock title={active.filePath} code={active.snippet} />
        </div>
      ) : (
        <div
          className={
            fullscreen
              ? 'fixed inset-0 z-50 bg-[var(--ui-bg)] p-4 sm:p-6 overflow-y-auto'
              : ''
          }
        >
          {fullscreen && (
            <div className="max-w-7xl mx-auto mb-4 flex flex-wrap items-center justify-between gap-4">
              <span className="text-sm font-semibold text-[var(--ui-text)]">
                {active.title} — Visualização Expandida
              </span>
              <div className="flex items-center gap-2">
                <ViewportControls device={device} onChange={setDevice} />
                <Button
                  size="sm"
                  variant="outline"
                  color="neutral"
                  leftIcon={<Minimize2 className="h-3.5 w-3.5" />}
                  onClick={() => setFullscreen(false)}
                >
                  Fechar Tela Cheia
                </Button>
              </div>
            </div>
          )}
          <div className={fullscreen ? 'max-w-7xl mx-auto' : ''}>
            <ResponsivePreviewFrame
              device={device}
              previewPath={`/?preview=1&kind=template&id=${active.id}`}
              title={active.title}
            >
              {active.render()}
            </ResponsivePreviewFrame>
          </div>
        </div>
      )}
    </div>
  );
}
