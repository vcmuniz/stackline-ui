import React, { useState } from 'react';
import { ArrowUpRight, Calendar } from 'lucide-react';
import {
  Accordion,
  Button,
  Card,
  Drawer,
  Input,
  SegmentedControl,
  Select,
  useToast,
} from '../lib';

export function AgencyProductLandingPage() {
  const { toast } = useToast();
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [clientName, setClientName] = useState('');
  const [projectScope, setProjectScope] = useState('design-system');

  const tiers = [
    {
      name: 'Para Times Iniciais',
      price: billing === 'annual' ? 'R$ 390' : 'R$ 490',
      cadence: '/mês por espaço',
      summary: 'Estrutura essencial para lançar o primeiro painel ou produto web.',
      limits: ['Até 5 editores ativos', '12 templates base inclusos', 'Suporte por e-mail em 24h'],
      featured: false,
    },
    {
      name: 'Para Operações em Escala',
      price: billing === 'annual' ? 'R$ 890' : 'R$ 1.120',
      cadence: '/mês por espaço',
      summary: 'Design system multi-marca com controle de tokens e auditoria.',
      limits: ['Até 25 editores ativos', 'Tokens CSS ilimitados', 'Revisão trimestral com arquiteto'],
      featured: true,
    },
    {
      name: 'Para Grandes Empresas',
      price: 'Sob consulta',
      cadence: 'Contrato anual dedicado',
      summary: 'Implementação sob medida com SSO, SLA contratual e treinamento.',
      limits: ['Editores ilimitados', 'Repositório privado dedicado', 'SLA de 99,95% garantido'],
      featured: false,
    },
  ];

  const handleSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim()) return;
    setDrawerOpen(false);
    setClientName('');
    toast({
      title: 'Diagnóstico agendado',
      description: 'Enviaremos o link da reunião de alinhamento.',
      type: 'success',
    });
  };

  return (
    <div className="bg-[var(--ui-bg)] text-[var(--ui-text)] border border-[var(--ui-border)] rounded-[var(--ui-radius-xl)] overflow-hidden">
      {/* Top Bar Contract (3 zonas) */}
      <header className="px-4 sm:px-6 lg:px-12 py-4 bg-[var(--ui-surface)] border-b border-[var(--ui-border)] flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#estudio"
          onClick={(e) => e.preventDefault()}
          className="text-lg font-bold tracking-tight text-[var(--ui-text)] whitespace-nowrap shrink-0 font-display"
        >
          Estúdio Forma
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--ui-text-secondary)]">
          <a href="#trabalho" className="hover:text-[var(--ui-text)] whitespace-nowrap shrink-0">
            Projetos
          </a>
          <a href="#planos" className="hover:text-[var(--ui-text)] whitespace-nowrap shrink-0">
            Planos
          </a>
          <a href="#duvidas" className="hover:text-[var(--ui-text)] whitespace-nowrap shrink-0">
            Dúvidas
          </a>
          <a href="#sobre" className="hover:text-[var(--ui-text)] whitespace-nowrap shrink-0">
            Estúdio
          </a>
        </nav>

        <Button size="sm" onClick={() => setDrawerOpen(true)}>
          Agendar Diagnóstico
        </Button>
      </header>

      {/* Hero Editorial */}
      <section id="trabalho" className="px-6 lg:px-12 py-12 lg:py-16 bg-[var(--ui-surface)] border-b border-[var(--ui-border)]">
        <div className="max-w-6xl mx-auto flex flex-col gap-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--ui-text)] leading-[1.1] [text-wrap:balance]">
                Sistemas de interface e produtos digitais construídos para durar.
              </h1>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-4">
              <p className="text-sm text-[var(--ui-text-secondary)] leading-relaxed">
                Unimos arquitetura frontend em React e Tailwind CSS com identidade visual consistente para equipes de engenharia.
              </p>
              <div>
                <Button
                  rightIcon={<ArrowUpRight className="h-4 w-4" />}
                  onClick={() => setDrawerOpen(true)}
                >
                  Iniciar Projeto
                </Button>
              </div>
            </div>
          </div>

          <div className="aspect-[16/9] max-h-[420px] w-full rounded-[var(--ui-radius-xl)] overflow-hidden border border-[var(--ui-border)] bg-[var(--ui-surface-subtle)]">
            <img
              src="/src/assets/images/studio_creative_workspace_1797189339245.jpg"
              alt="Ambiente de estúdio de design de produto com mesas de madeira e iluminação natural"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Matriz de Planos */}
      <section id="planos" className="px-6 lg:px-12 py-14">
        <div className="max-w-6xl mx-auto flex flex-col gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-[var(--ui-text)]">
                Modelos de Licenciamento &amp; Acompanhamento
              </h2>
              <p className="text-sm text-[var(--ui-text-muted)] mt-1">
                Limites transparentes e código-fonte sob total controle da sua equipe.
              </p>
            </div>
            <SegmentedControl
              value={billing}
              onChange={(v) => setBilling(v as 'monthly' | 'annual')}
              options={[
                { value: 'monthly', label: 'Mensal' },
                { value: 'annual', label: 'Anual (-20%)' },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {tiers.map((tier) => (
              <Card
                key={tier.name}
                padding="lg"
                className={`flex flex-col justify-between gap-6 ${
                  tier.featured ? 'border-[var(--ui-primary)] ring-1 ring-[var(--ui-primary)]' : ''
                }`}
              >
                <div className="flex flex-col gap-3">
                  <div className="text-sm font-semibold text-[var(--ui-text)]">{tier.name}</div>
                  <div>
                    <span className="text-3xl font-bold font-mono tabular-nums text-[var(--ui-text)]">
                      {tier.price}
                    </span>
                    <span className="text-xs text-[var(--ui-text-muted)] ml-1.5">{tier.cadence}</span>
                  </div>
                  <p className="text-xs text-[var(--ui-text-secondary)] leading-relaxed">
                    {tier.summary}
                  </p>
                  <ul className="pt-3 border-t border-[var(--ui-border)] flex flex-col gap-2 text-xs text-[var(--ui-text-secondary)]">
                    {tier.limits.map((lim) => (
                      <li key={lim} className="flex items-center gap-2">
                        <span className="text-[var(--ui-primary)] font-mono">—</span>
                        <span>{lim}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  variant={tier.featured ? 'solid' : 'outline'}
                  color={tier.featured ? 'primary' : 'neutral'}
                  fullWidth
                  onClick={() => setDrawerOpen(true)}
                >
                  Selecionar Plano
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="duvidas" className="px-6 lg:px-12 py-12 bg-[var(--ui-surface)] border-t border-[var(--ui-border)]">
        <div className="max-w-3xl mx-auto flex flex-col gap-6">
          <h2 className="text-2xl font-semibold text-[var(--ui-text)] text-center">
            Perguntas Frequentes
          </h2>
          <Accordion
            defaultOpenIds={['q1']}
            items={[
              {
                id: 'q1',
                title: 'Posso alterar o código dos componentes e publicar internamente?',
                content:
                  'Sim. Você recebe os arquivos TypeScript organizados em src/lib com configuração Vite pronta para compilar e publicar no seu registro privado ou público.',
              },
              {
                id: 'q2',
                title: 'Como funciona a personalização de cores para diferentes clientes?',
                content:
                  'Todas as cores, bordas e tipografias são definidas via variáveis CSS (--ui-primary, --ui-surface, --ui-radius-base), permitindo white-label sem recompilar o CSS.',
              },
              {
                id: 'q3',
                title: 'Os componentes atendem requisitos de acessibilidade?',
                content:
                  'Sim. Controles interativos implementam atributos ARIA, navegação por teclado e anéis de foco visíveis em modo claro e escuro.',
              },
            ]}
          />
        </div>
      </section>

      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Agendar Diagnóstico Técnico"
        description="Escolha o escopo inicial para receber nossa proposta."
      >
        <form onSubmit={handleSchedule} className="flex flex-col gap-4">
          <Input
            label="Seu Nome ou Empresa"
            required
            placeholder="Ex: Juliana Martins — TechSul"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
          />
          <Select
            label="Foco Principal"
            value={projectScope}
            onChange={setProjectScope}
            options={[
              { value: 'design-system', label: 'Design System & Biblioteca Vite' },
              { value: 'dashboard', label: 'Painel Administrativo Corporativo' },
              { value: 'landing', label: 'Landing Page Institucional' },
            ]}
          />
          <Button type="submit" fullWidth leftIcon={<Calendar className="h-4 w-4" />}>
            Confirmar Solicitação
          </Button>
        </form>
      </Drawer>
    </div>
  );
}
