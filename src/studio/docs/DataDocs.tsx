import React, { useState } from 'react';
import { Check, RefreshCw, ShieldCheck, Sparkles, Tag } from 'lucide-react';
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  DataTable,
  StatCard,
  StatusIndicator,
  Switch,
  useToast,
  type BadgeProps,
  type ComponentColor,
  type TableColumn,
} from '../../lib';
import { DocSection, type PropRow } from './DocPrimitives';

/* ==========================================================================
   Card & StatCard
   ========================================================================== */
export const CARD_PROPS: PropRow[] = [
  { name: 'padding', type: "'none' | 'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Espaçamento interno do cartão.' },
  { name: 'interactive', type: 'boolean', defaultValue: 'false', description: 'Adiciona realce de borda ao passar o mouse e cursor pointer.' },
  { name: 'StatCard.deltaTrend', type: "'up' | 'down' | 'neutral'", defaultValue: "'neutral'", description: 'Direção e cor do indicador de variação.' },
];

export function CardDocPage() {
  const { toast } = useToast();

  return (
    <>
      <DocSection
        title="Composição Completa (Header, Content e Footer)"
        description="Estrutura modular com borda sutil de 1px e suporte a modo interativo."
        code={`<Card padding="lg">
  <CardHeader>
    <div>
      <CardTitle>Resumo do Contrato</CardTitle>
      <CardDescription>Atualizado em dezembro de 2026</CardDescription>
    </div>
    <Badge color="success">Ativo</Badge>
  </CardHeader>
  <CardContent>Conteúdo principal...</CardContent>
  <CardFooter>
    <span className="text-xs text-[var(--ui-text-muted)]">SLA 99,9%</span>
    <Button size="sm">Gerenciar</Button>
  </CardFooter>
</Card>`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Card padding="lg">
            <CardHeader>
              <div>
                <CardTitle>Resumo da Assinatura</CardTitle>
                <CardDescription>Plano Corporativo Anual</CardDescription>
              </div>
              <Badge color="success" icon={<ShieldCheck className="h-3 w-3" />}>
                Ativo
              </Badge>
            </CardHeader>
            <CardContent>
              <p className="leading-relaxed">
                Inclui 50 assentos, auditoria completa de acessos e exportação automática de relatórios financeiros.
              </p>
            </CardContent>
            <CardFooter>
              <span className="text-xs text-[var(--ui-text-muted)]">Renovação: 15/01/2027</span>
              <Button size="sm" onClick={() => toast({ title: 'Detalhes da assinatura' })}>
                Gerenciar
              </Button>
            </CardFooter>
          </Card>

          <Card
            padding="lg"
            interactive
            onClick={() => toast({ title: 'Card interativo clicado', type: 'info' })}
            className="flex flex-col justify-between"
          >
            <div>
              <CardTitle>Card Interativo (interactive)</CardTitle>
              <CardDescription>Clique em qualquer ponto desta superfície.</CardDescription>
              <p className="text-sm text-[var(--ui-text-secondary)] mt-4 leading-relaxed">
                Ideal para galerias de seleção, atalhos de módulos administrativos ou listagens clicáveis.
              </p>
            </div>
            <div className="text-xs font-medium text-[var(--ui-primary)] pt-4">
              Abrir módulo →
            </div>
          </Card>
        </div>
      </DocSection>

      <DocSection
        title="Paddings Disponíveis (none, sm, md, lg)"
        description="Controle fino de espaçamento interno para listas, tabelas embutidas ou seções densas."
        code={`<Card padding="sm">...</Card>
<Card padding="md">...</Card>
<Card padding="lg">...</Card>`}
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {(['sm', 'md', 'lg'] as const).map((pad) => (
            <Card key={pad} padding={pad} className="bg-[var(--ui-bg)]">
              <div className="text-xs font-mono font-semibold text-[var(--ui-primary)]">
                padding="{pad}"
              </div>
              <p className="text-xs text-[var(--ui-text-muted)] mt-1">
                Espaçamento proporcional aplicado ao conteúdo interno.
              </p>
            </Card>
          ))}
        </div>
      </DocSection>

      <DocSection
        title="StatCard — Métricas e KPIs com Tabular Numerals"
        description="Alinhamento numérico preciso com variações positivas, negativas e neutras."
        code={`<StatCard label="Receita Mensal" value="R$ 142.800" delta="+18,4%" deltaTrend="up" context="Vs. mês anterior" />
<StatCard label="Cancelamentos" value="1,2%" delta="-0,4%" deltaTrend="down" context="Menor índice do ano" />`}
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard
            label="Receita Mensal"
            value="R$ 142.800"
            delta="+18,4%"
            deltaTrend="up"
            context="Comparado ao mês anterior"
          />
          <StatCard
            label="Taxa de Cancelamento"
            value="1,2%"
            delta="-0,4 pp"
            deltaTrend="down"
            context="Menor índice do semestre"
          />
          <StatCard
            label="Tempo Médio de Resposta"
            value="42 min"
            delta="0,0%"
            deltaTrend="neutral"
            context="Dentro da meta de 60 min"
          />
        </div>
      </DocSection>
    </>
  );
}

/* ==========================================================================
   Badge & StatusIndicator
   ========================================================================== */
export const BADGE_PROPS: PropRow[] = [
  { name: 'variant', type: "'soft' | 'solid' | 'outline'", defaultValue: "'soft'", description: 'Estilo do preenchimento e borda.' },
  { name: 'color', type: "ComponentColor | string", defaultValue: "'neutral'", description: 'Cor semântica ou código hex customizado.' },
  { name: 'icon', type: 'ReactNode', description: 'Ícone opcional à esquerda do rótulo.' },
  { name: 'onRemove', type: '() => void', description: 'Exibe botão de remoção (modo Tag interativa).' },
  { name: 'StatusIndicator.status', type: "'success' | 'warning' | 'danger' | 'info' | 'neutral'", description: 'Estado semântico com ícone + texto acessível.' },
];

export function BadgeDocPage() {
  const [tags, setTags] = useState(['React 19', 'Tailwind v4', 'Vite', 'WCAG AA']);
  const variants: NonNullable<BadgeProps['variant']>[] = ['soft', 'solid', 'outline'];
  const colors: ComponentColor[] = ['neutral', 'primary', 'success', 'warning', 'danger', 'info', '#7c3aed'];

  return (
    <>
      <DocSection
        title="Matriz Completa: Variantes x Cores"
        description="Todas as variantes combinadas com cores semânticas e hexadecimal."
        code={`<Badge variant="soft" color="primary">Soft</Badge>
<Badge variant="solid" color="success">Solid</Badge>
<Badge variant="outline" color="danger">Outline</Badge>
<Badge variant="solid" color="#7c3aed">Custom Hex</Badge>`}
      >
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--ui-border)] text-xs text-[var(--ui-text-muted)]">
                <th className="py-2 pr-4 font-medium">Cor</th>
                {variants.map((v) => (
                  <th key={v} className="py-2 px-3 font-mono font-medium">
                    {v}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--ui-border)]">
              {colors.map((c) => (
                <tr key={String(c)}>
                  <td className="py-3 pr-4 text-xs font-mono text-[var(--ui-text-secondary)]">
                    {String(c)}
                  </td>
                  {variants.map((v) => (
                    <td key={v} className="py-3 px-3">
                      <Badge variant={v} color={c}>
                        Rótulo
                      </Badge>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection
        title="Com Ícones, Tags Removíveis e StatusIndicator"
        description="Nunca sinalize estados críticos apenas por cor: StatusIndicator combina ícone e texto."
        code={`<Badge color="success" icon={<Check className="h-3 w-3" />}>Aprovado</Badge>
<Badge color="primary" onRemove={() => removeTag('Vite')}>Vite</Badge>
<StatusIndicator status="success" label="Operacional" />`}
      >
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge color="success" icon={<Check className="h-3 w-3" />}>
              Verificado
            </Badge>
            <Badge color="info" icon={<Tag className="h-3 w-3" />}>
              Versão Estável
            </Badge>
            <Badge color="#0f766e" icon={<Sparkles className="h-3 w-3" />}>
              Personalizado
            </Badge>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {tags.map((t) => (
              <Badge
                key={t}
                color="primary"
                onRemove={() => setTags((prev) => prev.filter((item) => item !== t))}
              >
                {t}
              </Badge>
            ))}
            {tags.length < 4 && (
              <Button
                size="sm"
                variant="ghost"
                color="neutral"
                onClick={() => setTags(['React 19', 'Tailwind v4', 'Vite', 'WCAG AA'])}
              >
                Restaurar tags
              </Button>
            )}
          </div>

          <div className="pt-3 border-t border-[var(--ui-border)] flex flex-wrap gap-6">
            <StatusIndicator status="success" label="Liquidado" />
            <StatusIndicator status="warning" label="Aguardando" />
            <StatusIndicator status="danger" label="Falha de Envio" />
            <StatusIndicator status="info" label="Em Revisão" />
            <StatusIndicator status="neutral" label="Arquivado" />
          </div>
        </div>
      </DocSection>
    </>
  );
}

/* ==========================================================================
   DataTable
   ========================================================================== */
export const DATATABLE_PROPS: PropRow[] = [
  { name: 'columns', type: 'TableColumn<T>[]', description: 'Definição de colunas com align, sortable e render customizado.' },
  { name: 'data', type: 'T[]', description: 'Array de registros com chave id: string.' },
  { name: 'searchable', type: 'boolean', defaultValue: 'false', description: 'Exibe barra de busca client-side instantânea.' },
  { name: 'selectable', type: 'boolean', defaultValue: 'false', description: 'Habilita checkboxes por linha e seleção da página.' },
  { name: 'loading', type: 'boolean', defaultValue: 'false', description: 'Substitui linhas por placeholders Skeleton.' },
  { name: 'pageSize', type: 'number', defaultValue: '6', description: 'Quantidade de itens por página.' },
  { name: 'onRowClick', type: '(row: T) => void', description: 'Disparado ao clicar em qualquer linha.' },
];

interface ProductRow {
  id: string;
  sku: string;
  name: string;
  category: string;
  stock: number;
  price: number;
  status: 'ok' | 'low' | 'out';
}

const PRODUCTS: ProductRow[] = [
  { id: '1', sku: 'PRD-101', name: 'Monitor Profissional 27"', category: 'Periféricos', stock: 42, price: 2490, status: 'ok' },
  { id: '2', sku: 'PRD-102', name: 'Teclado Mecânico Compacto', category: 'Periféricos', stock: 8, price: 580, status: 'low' },
  { id: '3', sku: 'PRD-103', name: 'Dock Thunderbolt USB-C', category: 'Conectividade', stock: 19, price: 1150, status: 'ok' },
  { id: '4', sku: 'PRD-104', name: 'Cadeira Ergonômica Tela', category: 'Mobiliário', stock: 0, price: 3200, status: 'out' },
  { id: '5', sku: 'PRD-105', name: 'Headset Cancelamento Ativo', category: 'Áudio', stock: 27, price: 890, status: 'ok' },
  { id: '6', sku: 'PRD-106', name: 'Suporte Articulado Duplo', category: 'Mobiliário', stock: 14, price: 420, status: 'ok' },
];

export function DataTableDocPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [emptyDemo, setEmptyDemo] = useState(false);
  const [selected, setSelected] = useState<string[]>(['1']);

  const columns: TableColumn<ProductRow>[] = [
    {
      key: 'sku',
      title: 'Código',
      sortable: true,
      render: (r) => <span className="font-mono text-xs">{r.sku}</span>,
    },
    { key: 'name', title: 'Produto', sortable: true },
    { key: 'category', title: 'Categoria', sortable: true },
    { key: 'stock', title: 'Estoque', align: 'right', sortable: true },
    {
      key: 'status',
      title: 'Situação',
      render: (r) =>
        r.status === 'ok' ? (
          <StatusIndicator status="success" label="Disponível" />
        ) : r.status === 'low' ? (
          <StatusIndicator status="warning" label="Baixo Estoque" />
        ) : (
          <StatusIndicator status="danger" label="Esgotado" />
        ),
    },
    {
      key: 'price',
      title: 'Valor Unitário',
      align: 'right',
      sortable: true,
      render: (r) => r.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
    },
  ];

  return (
    <DocSection
      title="Tabela Completa: Busca, Ordenação, Seleção, Loading e Empty State"
      description="Clique nos cabeçalhos para ordenar, use a barra de busca ou alterne os estados de carregamento e vazio."
      code={`<DataTable
  data={products}
  columns={columns}
  searchable
  selectable
  selectedIds={selected}
  onSelectionChange={setSelected}
  loading={loading}
  pageSize={4}
/>`}
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-6">
          <Switch checked={loading} onChange={setLoading} label="Simular Loading (Skeleton)" size="sm" />
          <Switch checked={emptyDemo} onChange={setEmptyDemo} label="Simular Estado Vazio" size="sm" />
          <span className="text-xs font-mono text-[var(--ui-text-muted)]">
            Selecionados: {selected.length}
          </span>
        </div>

        <DataTable
          data={emptyDemo ? [] : PRODUCTS}
          columns={columns}
          loading={loading}
          searchable
          searchPlaceholder="Filtrar por código ou produto..."
          selectable
          selectedIds={selected}
          onSelectionChange={setSelected}
          pageSize={4}
          onRowClick={(r) => toast({ title: `Item clicado: ${r.name}`, type: 'info' })}
          emptyAction={
            <Button size="sm" leftIcon={<RefreshCw className="h-3.5 w-3.5" />} onClick={() => setEmptyDemo(false)}>
              Restaurar Dados
            </Button>
          }
        />
      </div>
    </DocSection>
  );
}
