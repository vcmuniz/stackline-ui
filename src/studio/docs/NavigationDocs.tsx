import React, { useState } from 'react';
import { Bell, Layers, ShieldCheck } from 'lucide-react';
import {
  Accordion,
  Breadcrumb,
  Pagination,
  Tabs,
  useToast,
} from '../../lib';
import { DocSection, type PropRow } from './DocPrimitives';

/* ==========================================================================
   Tabs
   ========================================================================== */
export const TABS_PROPS: PropRow[] = [
  { name: 'items', type: 'TabItem[]', description: 'Lista de { id, label, icon?, content, disabled? }.' },
  { name: 'variant', type: "'line' | 'segmented'", defaultValue: "'line'", description: 'Aparência em linha sublinhada ou pílula segmentada.' },
  { name: 'defaultTab / activeTab', type: 'string', description: 'Modo não-controlado ou controlado.' },
  { name: 'onChange', type: '(id: string) => void', description: 'Callback disparado ao trocar de aba.' },
];

export function TabsDocPage() {
  const [controlled, setControlled] = useState('geral');

  const items = [
    {
      id: 'geral',
      label: 'Visão Geral',
      icon: <Layers className="h-4 w-4" />,
      content: (
        <p className="text-sm text-[var(--ui-text-secondary)]">
          Painel principal com configuração de atributos ARIA <code className="font-mono text-xs">role="tablist"</code> e <code className="font-mono text-xs">role="tabpanel"</code>.
        </p>
      ),
    },
    {
      id: 'seguranca',
      label: 'Segurança',
      icon: <ShieldCheck className="h-4 w-4" />,
      content: (
        <p className="text-sm text-[var(--ui-text-secondary)]">
          Políticas de acesso, chaves de API e registro de auditoria corporativa.
        </p>
      ),
    },
    {
      id: 'alertas',
      label: 'Notificações',
      icon: <Bell className="h-4 w-4" />,
      content: (
        <p className="text-sm text-[var(--ui-text-secondary)]">
          Preferências de webhooks e e-mails transacionais.
        </p>
      ),
    },
    {
      id: 'bloqueada',
      label: 'Desabilitada',
      disabled: true,
      content: <div />,
    },
  ];

  return (
    <>
      <DocSection
        title="Variante Line (Padrão)"
        description="Inclui suporte a ícones e aba desabilitada."
        code={`<Tabs variant="line" items={items} />`}
      >
        <Tabs variant="line" items={items} />
      </DocSection>

      <DocSection
        title="Variante Segmented (Controlada)"
        description="Formato compacto para alternar sub-visões dentro de cards."
        code={`<Tabs variant="segmented" activeTab={tab} onChange={setTab} items={items} />`}
      >
        <Tabs
          variant="segmented"
          activeTab={controlled}
          onChange={setControlled}
          items={items.slice(0, 3)}
        />
      </DocSection>
    </>
  );
}

/* ==========================================================================
   Accordion
   ========================================================================== */
export const ACCORDION_PROPS: PropRow[] = [
  { name: 'items', type: 'AccordionItem[]', description: 'Lista de { id, title, content }.' },
  { name: 'allowMultiple', type: 'boolean', defaultValue: 'false', description: 'Permite múltiplos painéis abertos simultaneamente.' },
  { name: 'defaultOpenIds', type: 'string[]', defaultValue: '[]', description: 'IDs inicialmente expandidos.' },
];

export function AccordionDocPage() {
  const faq = [
    {
      id: 'a1',
      title: 'Como funciona a troca de cores via CSS Variables?',
      content:
        'Todas as cores primárias, bordas, fundos e textos utilizam variáveis --ui-*. Ao alterar --ui-primary no :root ou no ThemeProvider, toda a árvore se adapta sem recompilar.',
    },
    {
      id: 'a2',
      title: 'Posso usar este componente em páginas de FAQ ou painéis?',
      content:
        'Sim. Ele implementa aria-expanded, aria-controls e bordas sutis que funcionam tanto em landing pages quanto em configurações de sistema.',
    },
    {
      id: 'a3',
      title: 'Qual é a diferença entre modo único e allowMultiple?',
      content:
        'No modo único (padrão), abrir um item fecha automaticamente os demais. Com allowMultiple=true, o usuário pode manter quantos itens quiser abertos.',
    },
  ];

  return (
    <>
      <DocSection
        title="Modo Único (Padrão)"
        description="Abre um painel por vez, fechando os outros automaticamente."
        code={`<Accordion defaultOpenIds={['a1']} items={faq} />`}
      >
        <Accordion defaultOpenIds={['a1']} items={faq} />
      </DocSection>

      <DocSection
        title="Modo Múltiplo (allowMultiple)"
        description="Permite expandir vários blocos ao mesmo tempo."
        code={`<Accordion allowMultiple defaultOpenIds={['a1', 'a2']} items={faq} />`}
      >
        <Accordion allowMultiple defaultOpenIds={['a1', 'a2']} items={faq} />
      </DocSection>
    </>
  );
}

/* ==========================================================================
   Breadcrumb & Pagination
   ========================================================================== */
export const BREADCRUMB_PAGINATION_PROPS: PropRow[] = [
  { name: 'Breadcrumb.items', type: 'BreadcrumbItem[]', description: 'Itens com { label, href?, onClick? }. O último recebe aria-current="page".' },
  { name: 'Pagination.currentPage', type: 'number', description: 'Página ativa atual (base 1).' },
  { name: 'Pagination.totalPages', type: 'number', description: 'Total de páginas disponíveis.' },
  { name: 'Pagination.onPageChange', type: '(page: number) => void', description: 'Disparado ao navegar entre páginas.' },
];

export function BreadcrumbPaginationDocPage() {
  const { toast } = useToast();
  const [page, setPage] = useState(2);

  return (
    <>
      <DocSection
        title="Breadcrumb — Trilha Hierárquica"
        description="Suporta callbacks onClick (SPA) ou links href tradicionais."
        code={`<Breadcrumb
  items={[
    { label: 'Início', onClick: () => {} },
    { label: 'Administração', onClick: () => {} },
    { label: 'Permissões de Equipe' },
  ]}
/>`}
      >
        <div className="flex flex-col gap-4">
          <Breadcrumb
            items={[
              { label: 'Início', onClick: () => toast({ title: 'Ir para Início' }) },
              { label: 'Controladoria', onClick: () => toast({ title: 'Ir para Controladoria' }) },
              { label: 'Faturamento Mensal' },
            ]}
          />
          <Breadcrumb
            items={[
              { label: 'Documentação', href: '#docs' },
              { label: 'Navegação', href: '#nav' },
              { label: 'Breadcrumb' },
            ]}
          />
        </div>
      </DocSection>

      <DocSection
        title="Pagination — Controle de Páginas"
        description="Desabilita automaticamente os botões nos extremos e exibe algarismos tabulares."
        code={`<Pagination currentPage={page} totalPages={7} onPageChange={setPage} />`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs font-mono text-[var(--ui-text-muted)]">
            Página selecionada: {page} de 7
          </span>
          <Pagination currentPage={page} totalPages={7} onPageChange={setPage} />
        </div>
      </DocSection>
    </>
  );
}
