import React, { useMemo, useState } from 'react';
import { Mail, Plus, RefreshCw, Trash2, Users } from 'lucide-react';
import {
  Avatar,
  Badge,
  Button,
  DataTable,
  Input,
  Modal,
  SegmentedControl,
  Select,
  StatCard,
  StatusIndicator,
  useToast,
  type TableColumn,
} from '../lib';

interface CustomerAccount {
  id: string;
  company: string;
  contactName: string;
  email: string;
  avatar?: string;
  plan: 'Corporativo' | 'Escala' | 'Inicial';
  status: 'active' | 'trial' | 'paused';
  seats: number;
  arr: number;
}

const INITIAL_CUSTOMERS: CustomerAccount[] = [
  {
    id: 'c1',
    company: 'Construtora Atlântica',
    contactName: 'Ana Carolina',
    email: 'ana@atlantica.com.br',
    avatar: '/src/assets/images/avatar_exec_ana_1797189339580.jpg',
    plan: 'Corporativo',
    status: 'active',
    seats: 48,
    arr: 86400,
  },
  {
    id: 'c2',
    company: 'Sistemas Horizonte',
    contactName: 'Lucas Mendes',
    email: 'lucas@horizonte.io',
    avatar: '/src/assets/images/avatar_dev_lucas_1797189341035.jpg',
    plan: 'Escala',
    status: 'active',
    seats: 24,
    arr: 43200,
  },
  {
    id: 'c3',
    company: 'Rede Viva Logística',
    contactName: 'Fernanda Dias',
    email: 'fernanda@redeviva.com.br',
    plan: 'Escala',
    status: 'trial',
    seats: 15,
    arr: 27000,
  },
  {
    id: 'c4',
    company: 'Grupo Alvorada Varejo',
    contactName: 'Pedro Henrique',
    email: 'pedro@alvorada.com.br',
    plan: 'Corporativo',
    status: 'active',
    seats: 64,
    arr: 115200,
  },
  {
    id: 'c5',
    company: 'Clínica Integra Saúde',
    contactName: 'Juliana Ribeiro',
    email: 'juliana@integrasaude.com.br',
    plan: 'Inicial',
    status: 'paused',
    seats: 6,
    arr: 9600,
  },
];

export function CrmAdminDashboard() {
  const { toast } = useToast();
  const [customers, setCustomers] = useState<CustomerAccount[]>(INITIAL_CUSTOMERS);
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);

  const [company, setCompany] = useState('');
  const [contact, setContact] = useState('');
  const [email, setEmail] = useState('');
  const [plan, setPlan] = useState<'Corporativo' | 'Escala' | 'Inicial'>('Escala');

  const filtered = useMemo(() => {
    if (statusFilter === 'all') return customers;
    return customers.filter((c) => c.status === statusFilter);
  }, [customers, statusFilter]);

  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !email.includes('@')) return;
    const newRow: CustomerAccount = {
      id: `c-${Date.now()}`,
      company: company.trim(),
      contactName: contact.trim() || 'Contato Principal',
      email: email.trim(),
      plan,
      status: 'trial',
      seats: plan === 'Corporativo' ? 30 : plan === 'Escala' ? 15 : 5,
      arr: plan === 'Corporativo' ? 54000 : plan === 'Escala' ? 27000 : 9600,
    };
    setCustomers((prev) => [newRow, ...prev]);
    setCompany('');
    setContact('');
    setEmail('');
    setInviteOpen(false);
    toast({
      title: 'Conta criada com sucesso',
      description: `${newRow.company} adicionada à carteira ativa.`,
      type: 'success',
    });
  };

  const handleDeleteSelected = () => {
    setCustomers((prev) => prev.filter((c) => !selectedIds.includes(c.id)));
    toast({
      title: `${selectedIds.length} conta(s) removida(s)`,
      type: 'warning',
    });
    setSelectedIds([]);
  };

  const columns: TableColumn<CustomerAccount>[] = [
    {
      key: 'company',
      title: 'Organização & Contato',
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-3">
          <Avatar src={row.avatar} alt={row.contactName} size="sm" />
          <div>
            <div className="font-medium text-[var(--ui-text)]">{row.company}</div>
            <div className="text-xs text-[var(--ui-text-muted)]">
              {row.contactName} · {row.email}
            </div>
          </div>
        </div>
      ),
    },
    {
      key: 'plan',
      title: 'Plano',
      sortable: true,
      render: (row) => (
        <Badge color={row.plan === 'Corporativo' ? 'primary' : 'neutral'}>
          {row.plan}
        </Badge>
      ),
    },
    {
      key: 'status',
      title: 'Situação',
      sortable: true,
      render: (row) =>
        row.status === 'active' ? (
          <StatusIndicator status="success" label="Ativa" />
        ) : row.status === 'trial' ? (
          <StatusIndicator status="info" label="Avaliação" />
        ) : (
          <StatusIndicator status="warning" label="Pausada" />
        ),
    },
    {
      key: 'seats',
      title: 'Assentos',
      align: 'right',
      sortable: true,
    },
    {
      key: 'arr',
      title: 'Receita Anual',
      align: 'right',
      sortable: true,
      render: (row) => row.arr.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
    },
  ];

  return (
    <div className="bg-[var(--ui-bg)] border border-[var(--ui-border)] rounded-[var(--ui-radius-xl)] p-6 flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-[var(--ui-text)]">
            Carteira de Contas Corporativas
          </h1>
          <p className="text-sm text-[var(--ui-text-muted)] mt-0.5">
            Gerencie licenças, contratos anuais e convites de acesso.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            color="neutral"
            size="sm"
            leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
            onClick={() => {
              setLoading(true);
              setTimeout(() => setLoading(false), 600);
            }}
          >
            Atualizar
          </Button>
          <Button
            size="sm"
            leftIcon={<Plus className="h-3.5 w-3.5" />}
            onClick={() => setInviteOpen(true)}
          >
            Nova Conta
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Total em Contratos (ARR)"
          value={customers
            .reduce((acc, c) => acc + c.arr, 0)
            .toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })}
          delta="+16,4%"
          deltaTrend="up"
        />
        <StatCard
          label="Licenças Ativas"
          value={String(customers.reduce((acc, c) => acc + c.seats, 0))}
          context={`${customers.length} organizações cadastradas`}
        />
        <StatCard
          label="Taxa de Retenção"
          value="97,8%"
          delta="+0,6%"
          deltaTrend="up"
          context="Últimos 12 meses"
        />
      </div>

      {selectedIds.length > 0 && (
        <div className="px-4 py-2.5 bg-[var(--ui-primary-soft)] border border-[var(--ui-primary)] rounded-[var(--ui-radius-md)] flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-medium text-[var(--ui-text)]">
            {selectedIds.length} conta(s) selecionada(s) para ação em lote
          </span>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              color="neutral"
              leftIcon={<Mail className="h-3.5 w-3.5" />}
              onClick={() =>
                toast({
                  title: 'Comunicado enviado',
                  description: `E-mail disparado para ${selectedIds.length} contato(s).`,
                  type: 'info',
                })
              }
            >
              Enviar Comunicado
            </Button>
            <Button
              size="sm"
              variant="solid"
              color="danger"
              leftIcon={<Trash2 className="h-3.5 w-3.5" />}
              onClick={handleDeleteSelected}
            >
              Remover
            </Button>
          </div>
        </div>
      )}

      <DataTable
        data={filtered}
        columns={columns}
        loading={loading}
        searchable
        searchPlaceholder="Filtrar por empresa ou e-mail..."
        selectable
        selectedIds={selectedIds}
        onSelectionChange={setSelectedIds}
        pageSize={5}
        emptyAction={
          <Button size="sm" onClick={() => setStatusFilter('all')}>
            Limpar Filtros
          </Button>
        }
        toolbarExtra={
          <SegmentedControl
            size="sm"
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { value: 'all', label: 'Todas' },
              { value: 'active', label: 'Ativas' },
              { value: 'trial', label: 'Avaliação' },
              { value: 'paused', label: 'Pausadas' },
            ]}
          />
        }
      />

      <Modal
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title="Cadastrar Organização"
        description="Crie uma conta em período de avaliação e envie as credenciais."
      >
        <form onSubmit={handleAddCustomer} className="flex flex-col gap-4">
          <Input
            label="Nome da Empresa"
            required
            placeholder="Ex: Metalúrgica Central S.A."
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Responsável"
              placeholder="Nome completo"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
            />
            <Input
              label="E-mail Corporativo"
              required
              type="email"
              placeholder="nome@empresa.com.br"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <Select
            label="Plano Inicial"
            value={plan}
            onChange={(v) => setPlan(v as 'Corporativo' | 'Escala' | 'Inicial')}
            options={[
              { value: 'Inicial', label: 'Inicial — 5 assentos' },
              { value: 'Escala', label: 'Escala — 15 assentos' },
              { value: 'Corporativo', label: 'Corporativo — 30 assentos' },
            ]}
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" color="neutral" onClick={() => setInviteOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" leftIcon={<Users className="h-4 w-4" />}>
              Criar Conta
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
