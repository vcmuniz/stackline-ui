import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Building2,
  Download,
  FileSpreadsheet,
  LayoutDashboard,
  Plus,
  Receipt,
  ShieldCheck,
} from 'lucide-react';
import {
  Avatar,
  Breadcrumb,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  DataTable,
  Drawer,
  Input,
  Modal,
  Progress,
  SegmentedControl,
  Select,
  StatCard,
  StatusIndicator,
  useToast,
  type TableColumn,
} from '../lib';

interface LedgerEntry {
  id: string;
  code: string;
  counterparty: string;
  costCenter: string;
  dueDate: string;
  status: 'settled' | 'pending' | 'review';
  amount: number;
}

const INITIAL_ENTRIES: LedgerEntry[] = [
  { id: '1', code: 'NF-2026-081', counterparty: 'Nuvem Atlântico S.A.', costCenter: 'Infraestrutura', dueDate: '12/12/2026', status: 'settled', amount: 42800 },
  { id: '2', code: 'NF-2026-082', counterparty: 'Logística Sul Ltda', costCenter: 'Operações', dueDate: '14/12/2026', status: 'pending', amount: 18450 },
  { id: '3', code: 'NF-2026-083', counterparty: 'Estúdio Paulista Digital', costCenter: 'Marketing', dueDate: '15/12/2026', status: 'review', amount: 12900 },
  { id: '4', code: 'NF-2026-084', counterparty: 'Rede Segura Telecom', costCenter: 'Infraestrutura', dueDate: '16/12/2026', status: 'settled', amount: 9600 },
  { id: '5', code: 'NF-2026-085', counterparty: 'Consultoria Horizonte', costCenter: 'Financeiro', dueDate: '18/12/2026', status: 'settled', amount: 31200 },
  { id: '6', code: 'NF-2026-086', counterparty: 'Energia Limpa Brasil', costCenter: 'Instalações', dueDate: '20/12/2026', status: 'pending', amount: 7420 },
  { id: '7', code: 'NF-2026-087', counterparty: 'Apex Dados Corporativos', costCenter: 'Engenharia', dueDate: '22/12/2026', status: 'settled', amount: 24500 },
];

const MONTHLY_CASHFLOW = [
  { month: 'Jul', inflow: 310, outflow: 195 },
  { month: 'Ago', inflow: 342, outflow: 205 },
  { month: 'Set', inflow: 368, outflow: 218 },
  { month: 'Out', inflow: 390, outflow: 212 },
  { month: 'Nov', inflow: 428, outflow: 230 },
  { month: 'Dez', inflow: 465, outflow: 238 },
];

export function CorporateFinanceDashboard() {
  const { toast } = useToast();
  const [nav, setNav] = useState<'overview' | 'billing' | 'centers' | 'audit'>('overview');
  const [statusFilter, setStatusFilter] = useState('all');
  const [entries, setEntries] = useState<LedgerEntry[]>(INITIAL_ENTRIES);
  const [activeEntry, setActiveEntry] = useState<LedgerEntry | null>(null);
  const [newModalOpen, setNewModalOpen] = useState(false);

  // Novo lançamento form
  const [newCounterparty, setNewCounterparty] = useState('');
  const [newCenter, setNewCenter] = useState('Operações');
  const [newAmount, setNewAmount] = useState('');

  const filtered = useMemo(() => {
    if (statusFilter === 'all') return entries;
    return entries.filter((e) => e.status === statusFilter);
  }, [entries, statusFilter]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCounterparty.trim() || !newAmount.trim()) return;
    const numeric = Number(newAmount.replace(',', '.')) || 0;
    const created: LedgerEntry = {
      id: String(Date.now()),
      code: `NF-2026-0${entries.length + 81}`,
      counterparty: newCounterparty.trim(),
      costCenter: newCenter,
      dueDate: '28/12/2026',
      status: 'pending',
      amount: numeric,
    };
    setEntries((prev) => [created, ...prev]);
    setNewCounterparty('');
    setNewAmount('');
    setNewModalOpen(false);
    toast({
      title: 'Lançamento registrado',
      description: `${created.code} adicionado ao fluxo de pagamentos.`,
      type: 'success',
    });
  };

  const columns: TableColumn<LedgerEntry>[] = [
    {
      key: 'code',
      title: 'Documento',
      sortable: true,
      render: (r) => <span className="font-mono text-xs font-medium">{r.code}</span>,
    },
    { key: 'counterparty', title: 'Fornecedor / Contraparte', sortable: true },
    { key: 'costCenter', title: 'Centro de Custo', sortable: true },
    {
      key: 'dueDate',
      title: 'Vencimento',
      render: (r) => <span className="font-mono tabular-nums text-xs">{r.dueDate}</span>,
    },
    {
      key: 'status',
      title: 'Situação',
      sortable: true,
      render: (r) =>
        r.status === 'settled' ? (
          <StatusIndicator status="success" label="Liquidado" />
        ) : r.status === 'pending' ? (
          <StatusIndicator status="warning" label="Aguardando" />
        ) : (
          <StatusIndicator status="info" label="Em Revisão" />
        ),
    },
    {
      key: 'amount',
      title: 'Valor',
      align: 'right',
      sortable: true,
      render: (r) => r.amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
    },
  ];

  const navItems = [
    { id: 'overview', label: 'Visão Geral', Icon: LayoutDashboard },
    { id: 'billing', label: 'Lançamentos', Icon: Receipt },
    { id: 'centers', label: 'Centros de Custo', Icon: Building2 },
    { id: 'audit', label: 'Conformidade', Icon: ShieldCheck },
  ] as const;

  return (
    <div className="min-h-[720px] bg-[var(--ui-bg)] text-[var(--ui-text)] border border-[var(--ui-border)] rounded-[var(--ui-radius-xl)] overflow-hidden grid grid-cols-1 lg:grid-cols-[248px_1fr]">
      {/* Sidebar Corporativa */}
      <aside className="bg-[var(--ui-surface)] border-b lg:border-b-0 lg:border-r border-[var(--ui-border)] p-4 flex flex-col justify-between gap-6">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2.5 px-2 pt-1">
            <div className="h-8 w-8 rounded-[var(--ui-radius-md)] bg-[var(--ui-primary)] text-[var(--ui-primary-foreground)] flex items-center justify-center font-bold text-sm">
              V
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-[var(--ui-text)] truncate">
                Grupo Meridian
              </div>
              <div className="text-[11px] text-[var(--ui-text-muted)] truncate">
                Controladoria &amp; Caixa
              </div>
            </div>
          </div>

          <nav aria-label="Menu do painel financeiro" className="flex flex-row lg:flex-col gap-1 overflow-x-auto">
            {navItems.map(({ id, label, Icon }) => {
              const active = nav === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setNav(id)}
                  className={`flex items-center gap-2.5 px-3 py-2 text-sm font-medium rounded-[var(--ui-radius-md)] whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[var(--ui-primary-soft)] text-[var(--ui-primary)]'
                      : 'text-[var(--ui-text-secondary)] hover:bg-[var(--ui-surface-subtle)] hover:text-[var(--ui-text)]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:flex items-center gap-3 px-2 pt-4 border-t border-[var(--ui-border)]">
          <Avatar
            src="/src/assets/images/avatar_exec_ana_1797189339580.jpg"
            alt="Ana Carolina Souza"
            size="sm"
          />
          <div className="min-w-0">
            <div className="text-xs font-semibold text-[var(--ui-text)] truncate">
              Ana Carolina
            </div>
            <div className="text-[11px] text-[var(--ui-text-muted)] truncate">
              Diretoria Financeira
            </div>
          </div>
        </div>
      </aside>

      {/* Área Principal */}
      <div className="flex flex-col min-w-0">
        {/* Top Header */}
        <header className="px-6 py-4 bg-[var(--ui-surface)] border-b border-[var(--ui-border)] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <Breadcrumb
              items={[
                { label: 'Controladoria' },
                { label: navItems.find((n) => n.id === nav)?.label || 'Visão Geral' },
              ]}
            />
            <h1 className="text-lg font-semibold text-[var(--ui-text)]">
              Painel Executivo Financeiro
            </h1>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Button
              variant="outline"
              color="neutral"
              size="sm"
              leftIcon={<Download className="h-3.5 w-3.5" />}
              onClick={() =>
                toast({
                  title: 'Relatório exportado',
                  description: 'Planilha de fluxo de caixa pronta.',
                  type: 'info',
                })
              }
            >
              Exportar
            </Button>
            <Button
              size="sm"
              leftIcon={<Plus className="h-3.5 w-3.5" />}
              onClick={() => setNewModalOpen(true)}
            >
              Novo Lançamento
            </Button>
          </div>
        </header>

        {/* Corpo */}
        <div className="p-6 flex flex-col gap-6">
          {/* 4 KPIs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <StatCard
              label="Saldo Consolidado"
              value="R$ 1.842.900"
              delta="+8,4%"
              deltaTrend="up"
              context="Atualizado hoje às 09:30"
            />
            <StatCard
              label="Receita Bruta (Dez)"
              value="R$ 465.000"
              delta="+12,1%"
              deltaTrend="up"
              context="Meta mensal: R$ 450.000"
            />
            <StatCard
              label="Despesas Comprometidas"
              value="R$ 238.400"
              delta="+3,2%"
              deltaTrend="neutral"
              context="64% já liquidado"
            />
            <StatCard
              label="Margem Operacional"
              value="48,7%"
              delta="+2,1 pp"
              deltaTrend="up"
              context="Acima da média do trimestre"
            />
          </div>

          {/* Gráfico + Orçamentos */}
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6">
            <Card padding="md">
              <CardHeader>
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-[var(--ui-primary)]" aria-hidden="true" />
                    <span>Fluxo Semestral (R$ mil)</span>
                  </CardTitle>
                  <CardDescription>Entradas versus saídas operacionais nos últimos 6 meses.</CardDescription>
                </div>
                <div className="flex items-center gap-4 text-xs text-[var(--ui-text-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[var(--ui-primary)]" aria-hidden="true" />
                    Entradas
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[var(--ui-border-strong)]" aria-hidden="true" />
                    Saídas
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-52 flex items-end justify-between gap-3 pt-4 px-2 border-b border-[var(--ui-border)]">
                  {MONTHLY_CASHFLOW.map((item) => {
                    const max = 500;
                    const inH = Math.round((item.inflow / max) * 100);
                    const outH = Math.round((item.outflow / max) * 100);
                    return (
                      <div key={item.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                        <div className="w-full max-w-[44px] flex items-end justify-center gap-1.5 h-40">
                          <div
                            title={`Entradas: R$ ${item.inflow}k`}
                            style={{ height: `${inH}%` }}
                            className="w-4 bg-[var(--ui-primary)] rounded-t-[var(--ui-radius-sm)] transition-all"
                          />
                          <div
                            title={`Saídas: R$ ${item.outflow}k`}
                            style={{ height: `${outH}%` }}
                            className="w-4 bg-[var(--ui-border-strong)] rounded-t-[var(--ui-radius-sm)] transition-all"
                          />
                        </div>
                        <span className="text-xs font-mono text-[var(--ui-text-muted)] pb-2">
                          {item.month}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card padding="md" className="flex flex-col justify-between">
              <div>
                <CardTitle>Execução Orçamentária</CardTitle>
                <CardDescription>Consumo por diretoria em dezembro.</CardDescription>
              </div>
              <div className="flex flex-col gap-4 my-4">
                <Progress label="Infraestrutura & Nuvem" value={82} showValue color="primary" />
                <Progress label="Operações & Logística" value={64} showValue color="success" />
                <Progress label="Marketing Corporativo" value={91} showValue color="warning" />
                <Progress label="Segurança & Auditoria" value={45} showValue color="info" />
              </div>
              <Button
                variant="outline"
                color="neutral"
                size="sm"
                leftIcon={<FileSpreadsheet className="h-3.5 w-3.5" />}
                onClick={() => toast({ title: 'Detalhamento aberto', type: 'info' })}
              >
                Ver Detalhamento Anual
              </Button>
            </Card>
          </div>

          {/* Tabela de Lançamentos */}
          <DataTable
            data={filtered}
            columns={columns}
            searchable
            searchPlaceholder="Buscar por código ou fornecedor..."
            pageSize={5}
            onRowClick={(row) => setActiveEntry(row)}
            toolbarExtra={
              <SegmentedControl
                size="sm"
                value={statusFilter}
                onChange={setStatusFilter}
                options={[
                  { value: 'all', label: 'Todos' },
                  { value: 'settled', label: 'Liquidados' },
                  { value: 'pending', label: 'Aguardando' },
                  { value: 'review', label: 'Revisão' },
                ]}
              />
            }
          />
        </div>
      </div>

      {/* Drawer de Inspeção de Lançamento */}
      <Drawer
        open={Boolean(activeEntry)}
        onClose={() => setActiveEntry(null)}
        title={activeEntry ? `Documento ${activeEntry.code}` : ''}
        description="Detalhes da obrigação financeira"
        footer={
          activeEntry && activeEntry.status !== 'settled' ? (
            <Button
              fullWidth
              onClick={() => {
                setEntries((prev) =>
                  prev.map((item) =>
                    item.id === activeEntry.id ? { ...item, status: 'settled' } : item
                  )
                );
                setActiveEntry(null);
                toast({
                  title: 'Pagamento liquidado',
                  description: `${activeEntry.code} marcado como liquidado.`,
                  type: 'success',
                });
              }}
            >
              Aprovar e Liquidar Pagamento
            </Button>
          ) : (
            <Button variant="outline" color="neutral" fullWidth onClick={() => setActiveEntry(null)}>
              Fechar
            </Button>
          )
        }
      >
        {activeEntry && (
          <div className="flex flex-col gap-4">
            <div className="p-4 rounded-[var(--ui-radius-md)] bg-[var(--ui-bg)] border border-[var(--ui-border)] flex flex-col gap-2">
              <span className="text-xs text-[var(--ui-text-muted)]">Valor Total</span>
              <span className="text-2xl font-semibold font-mono tabular-nums text-[var(--ui-text)]">
                {activeEntry.amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <div className="text-[var(--ui-text-muted)]">Contraparte</div>
                <div className="font-medium text-[var(--ui-text)] mt-1">{activeEntry.counterparty}</div>
              </div>
              <div>
                <div className="text-[var(--ui-text-muted)]">Centro de Custo</div>
                <div className="font-medium text-[var(--ui-text)] mt-1">{activeEntry.costCenter}</div>
              </div>
              <div>
                <div className="text-[var(--ui-text-muted)]">Vencimento</div>
                <div className="font-mono text-[var(--ui-text)] mt-1">{activeEntry.dueDate}</div>
              </div>
              <div>
                <div className="text-[var(--ui-text-muted)]">Situação</div>
                <div className="mt-1">
                  <StatusIndicator
                    status={
                      activeEntry.status === 'settled'
                        ? 'success'
                        : activeEntry.status === 'pending'
                        ? 'warning'
                        : 'info'
                    }
                    label={
                      activeEntry.status === 'settled'
                        ? 'Liquidado'
                        : activeEntry.status === 'pending'
                        ? 'Aguardando'
                        : 'Em Revisão'
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </Drawer>

      {/* Modal Novo Lançamento */}
      <Modal
        open={newModalOpen}
        onClose={() => setNewModalOpen(false)}
        title="Novo Lançamento Financeiro"
        description="Adicione uma nova fatura ou ordem de pagamento ao fluxo."
      >
        <form onSubmit={handleCreate} className="flex flex-col gap-4">
          <Input
            label="Fornecedor / Contraparte"
            required
            placeholder="Ex: Serviços Tecnológicos Sul Ltda"
            value={newCounterparty}
            onChange={(e) => setNewCounterparty(e.target.value)}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Centro de Custo"
              value={newCenter}
              onChange={setNewCenter}
              options={[
                { value: 'Infraestrutura', label: 'Infraestrutura' },
                { value: 'Operações', label: 'Operações' },
                { value: 'Marketing', label: 'Marketing' },
                { value: 'Financeiro', label: 'Financeiro' },
              ]}
            />
            <Input
              label="Valor (R$)"
              required
              type="number"
              min="1"
              step="0.01"
              placeholder="15000"
              value={newAmount}
              onChange={(e) => setNewAmount(e.target.value)}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" color="neutral" onClick={() => setNewModalOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit">Registrar Lançamento</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
