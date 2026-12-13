import React from 'react';
import {
  BUTTON_PROPS,
  ButtonDocPage,
  TOOLTIP_DROPDOWN_PROPS,
  TooltipDropdownDocPage,
} from './ActionsDocs';
import {
  BADGE_PROPS,
  BadgeDocPage,
  CARD_PROPS,
  CardDocPage,
  DATATABLE_PROPS,
  DataTableDocPage,
} from './DataDocs';
import type { PropRow } from './DocPrimitives';
import {
  ALERT_PROPS,
  AVATAR_PROPS,
  AlertDocPage,
  AvatarDocPage,
  EMPTYSTATE_PROPS,
  EmptyStateDocPage,
  PROGRESS_SKELETON_PROPS,
  ProgressSkeletonDocPage,
  TOAST_PROPS,
  ToastDocPage,
} from './FeedbackDocs';
import {
  CHECKBOX_PROPS,
  CheckboxDocPage,
  INPUT_PROPS,
  InputDocPage,
  RADIO_SEGMENTED_PROPS,
  RadioSegmentedDocPage,
  SELECT_PROPS,
  SelectDocPage,
  SWITCH_PROPS,
  SwitchDocPage,
} from './FormsDocs';
import {
  ACCORDION_PROPS,
  AccordionDocPage,
  BREADCRUMB_PAGINATION_PROPS,
  BreadcrumbPaginationDocPage,
  TABS_PROPS,
  TabsDocPage,
} from './NavigationDocs';
import {
  DRAWER_PROPS,
  DrawerDocPage,
  MODAL_PROPS,
  ModalDocPage,
} from './OverlaysDocs';

export type DocCategory =
  | 'Ações'
  | 'Formulários'
  | 'Exibição de Dados'
  | 'Navegação'
  | 'Sobreposições'
  | 'Feedback';

export interface ComponentDocEntry {
  id: string;
  name: string;
  category: DocCategory;
  summary: string;
  importStatement: string;
  propsList: PropRow[];
  render: () => React.ReactNode;
}

export const COMPONENT_DOCS: ComponentDocEntry[] = [
  {
    id: 'button',
    name: 'Button & ButtonGroup',
    category: 'Ações',
    summary: 'Botões com 5 variantes, 6 cores semânticas ou hex customizado, tamanhos, ícones e carregamento.',
    importStatement: `import { Button, ButtonGroup } from './lib';`,
    propsList: BUTTON_PROPS,
    render: () => <ButtonDocPage />,
  },
  {
    id: 'tooltip-dropdown',
    name: 'Tooltip & DropdownMenu',
    category: 'Ações',
    summary: 'Dicas de contexto acessíveis por teclado e menus suspensos com atalhos e ações destrutivas.',
    importStatement: `import { Tooltip, DropdownMenu } from './lib';`,
    propsList: TOOLTIP_DROPDOWN_PROPS,
    render: () => <TooltipDropdownDocPage />,
  },
  {
    id: 'input',
    name: 'Input & Textarea',
    category: 'Formulários',
    summary: 'Campos de texto e multilinha com addons, botão limpar, validação e acessibilidade automática.',
    importStatement: `import { Input, Textarea } from './lib';`,
    propsList: INPUT_PROPS,
    render: () => <InputDocPage />,
  },
  {
    id: 'select',
    name: 'Select',
    category: 'Formulários',
    summary: 'Caixa de seleção customizada com busca interna, descrições, limpeza e navegação por teclado.',
    importStatement: `import { Select } from './lib';`,
    propsList: SELECT_PROPS,
    render: () => <SelectDocPage />,
  },
  {
    id: 'checkbox',
    name: 'Checkbox',
    category: 'Formulários',
    summary: 'Caixa de seleção com suporte a estado indeterminado, descrição e troca de cor.',
    importStatement: `import { Checkbox } from './lib';`,
    propsList: CHECKBOX_PROPS,
    render: () => <CheckboxDocPage />,
  },
  {
    id: 'switch',
    name: 'Switch',
    category: 'Formulários',
    summary: 'Interruptor acessível (role="switch") em dois tamanhos e cores personalizáveis.',
    importStatement: `import { Switch } from './lib';`,
    propsList: SWITCH_PROPS,
    render: () => <SwitchDocPage />,
  },
  {
    id: 'radio-segmented',
    name: 'RadioGroup & SegmentedControl',
    category: 'Formulários',
    summary: 'Grupos de seleção única vertical/horizontal e alternadores segmentados compactos.',
    importStatement: `import { RadioGroup, SegmentedControl } from './lib';`,
    propsList: RADIO_SEGMENTED_PROPS,
    render: () => <RadioSegmentedDocPage />,
  },
  {
    id: 'card',
    name: 'Card & StatCard',
    category: 'Exibição de Dados',
    summary: 'Superfícies estruturais modulares e cartões de KPI com algarismos tabulares.',
    importStatement: `import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, StatCard } from './lib';`,
    propsList: CARD_PROPS,
    render: () => <CardDocPage />,
  },
  {
    id: 'badge',
    name: 'Badge & StatusIndicator',
    category: 'Exibição de Dados',
    summary: 'Rótulos, tags removíveis e indicadores de estado acessíveis (ícone + texto).',
    importStatement: `import { Badge, StatusIndicator } from './lib';`,
    propsList: BADGE_PROPS,
    render: () => <BadgeDocPage />,
  },
  {
    id: 'datatable',
    name: 'DataTable',
    category: 'Exibição de Dados',
    summary: 'Tabela estilo Ant Design com busca, ordenação, seleção em lote, paginação e skeleton.',
    importStatement: `import { DataTable, type TableColumn } from './lib';`,
    propsList: DATATABLE_PROPS,
    render: () => <DataTableDocPage />,
  },
  {
    id: 'tabs',
    name: 'Tabs',
    category: 'Navegação',
    summary: 'Abas em linha ou segmentadas com painéis vinculados por ARIA e suporte a ícones.',
    importStatement: `import { Tabs } from './lib';`,
    propsList: TABS_PROPS,
    render: () => <TabsDocPage />,
  },
  {
    id: 'accordion',
    name: 'Accordion',
    category: 'Navegação',
    summary: 'Painéis expansíveis com modo único ou múltiplo e controle de abertura inicial.',
    importStatement: `import { Accordion } from './lib';`,
    propsList: ACCORDION_PROPS,
    render: () => <AccordionDocPage />,
  },
  {
    id: 'breadcrumb-pagination',
    name: 'Breadcrumb & Pagination',
    category: 'Navegação',
    summary: 'Trilhas hierárquicas de navegação e paginação numérica acessível.',
    importStatement: `import { Breadcrumb, Pagination } from './lib';`,
    propsList: BREADCRUMB_PAGINATION_PROPS,
    render: () => <BreadcrumbPaginationDocPage />,
  },
  {
    id: 'modal',
    name: 'Modal',
    category: 'Sobreposições',
    summary: 'Janelas de diálogo modais em 4 tamanhos com fechamento por Escape e rodapé fixo.',
    importStatement: `import { Modal } from './lib';`,
    propsList: MODAL_PROPS,
    render: () => <ModalDocPage />,
  },
  {
    id: 'drawer',
    name: 'Drawer',
    category: 'Sobreposições',
    summary: 'Painéis laterais deslizantes à esquerda ou direita em 3 larguras.',
    importStatement: `import { Drawer } from './lib';`,
    propsList: DRAWER_PROPS,
    render: () => <DrawerDocPage />,
  },
  {
    id: 'alert',
    name: 'Alert',
    category: 'Feedback',
    summary: 'Avisos contextuais semânticos com suporte a fechamento e ação integrada.',
    importStatement: `import { Alert } from './lib';`,
    propsList: ALERT_PROPS,
    render: () => <AlertDocPage />,
  },
  {
    id: 'progress-skeleton',
    name: 'Progress & Skeleton',
    category: 'Feedback',
    summary: 'Barras de progresso coloridas e placeholders animados para carregamento.',
    importStatement: `import { Progress, Skeleton } from './lib';`,
    propsList: PROGRESS_SKELETON_PROPS,
    render: () => <ProgressSkeletonDocPage />,
  },
  {
    id: 'avatar',
    name: 'Avatar & AvatarGroup',
    category: 'Feedback',
    summary: 'Retratos com fallback automático para iniciais e agrupamento empilhado.',
    importStatement: `import { Avatar, AvatarGroup } from './lib';`,
    propsList: AVATAR_PROPS,
    render: () => <AvatarDocPage />,
  },
  {
    id: 'emptystate',
    name: 'EmptyState',
    category: 'Feedback',
    summary: 'Estado vazio padronizado com ícone, mensagem orientativa e ação de retorno.',
    importStatement: `import { EmptyState } from './lib';`,
    propsList: EMPTYSTATE_PROPS,
    render: () => <EmptyStateDocPage />,
  },
  {
    id: 'toast',
    name: 'Toast (Notificações)',
    category: 'Feedback',
    summary: 'Sistema global de notificações empilháveis via ToastProvider e hook useToast.',
    importStatement: `import { ToastProvider, useToast } from './lib';`,
    propsList: TOAST_PROPS,
    render: () => <ToastDocPage />,
  },
];

export const DOC_CATEGORIES: DocCategory[] = [
  'Ações',
  'Formulários',
  'Exibição de Dados',
  'Navegação',
  'Sobreposições',
  'Feedback',
];
