import React, { useState } from 'react';
import { ArrowRight, Building, CheckCircle2, Shield, Workflow } from 'lucide-react';
import {
  Alert,
  Button,
  Card,
  Input,
  Textarea,
  useToast,
} from '../lib';

export function CorporateLandingPage() {
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [emailError, setEmailError] = useState('');

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || !email.includes('.')) {
      setEmailError('Informe um e-mail corporativo válido.');
      return;
    }
    setEmailError('');
    setSubmitted(true);
    toast({
      title: 'Solicitação recebida',
      description: 'Nossa equipe técnica responderá em até 1 dia útil.',
      type: 'success',
    });
  };

  return (
    <div className="bg-[var(--ui-bg)] text-[var(--ui-text)] border border-[var(--ui-border)] rounded-[var(--ui-radius-xl)] overflow-hidden">
      {/* Top Bar Contract: exatamente 3 zonas */}
      <header className="px-4 sm:px-6 lg:px-12 py-4 bg-[var(--ui-surface)] border-b border-[var(--ui-border)] flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#topo"
          onClick={(e) => e.preventDefault()}
          className="text-lg font-bold tracking-tight text-[var(--ui-text)] whitespace-nowrap shrink-0 font-display"
        >
          NovaInfra
        </a>

        <nav
          aria-label="Navegação da landing page"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--ui-text-secondary)]"
        >
          <a href="#capacidades" className="hover:text-[var(--ui-text)] transition-colors whitespace-nowrap shrink-0">
            Capacidades
          </a>
          <a href="#resultados" className="hover:text-[var(--ui-text)] transition-colors whitespace-nowrap shrink-0">
            Resultados
          </a>
          <a href="#seguranca" className="hover:text-[var(--ui-text)] transition-colors whitespace-nowrap shrink-0">
            Segurança
          </a>
          <a href="#contato" className="hover:text-[var(--ui-text)] transition-colors whitespace-nowrap shrink-0">
            Contato
          </a>
        </nav>

        <div className="shrink-0">
          <Button
            size="sm"
            onClick={() => {
              document.getElementById('lead-form-section')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Agendar Demonstração
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-6 lg:px-12 py-12 lg:py-16 bg-[var(--ui-surface)] border-b border-[var(--ui-border)]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center gap-6">
            <p className="text-xs font-medium text-[var(--ui-text-muted)]">
              Infraestrutura Financeira B2B · Operação em São Paulo
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--ui-text)] leading-[1.12] [text-wrap:balance]">
              Controle tesouraria e conciliação bancária sem planilhas paralelas.
            </h1>
            <p className="text-base text-[var(--ui-text-secondary)] leading-relaxed max-w-xl">
              Conecte contas empresariais, automatize aprovações por alçada e feche o balanço mensal com rastreabilidade contábil completa.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" />}
                onClick={() => {
                  document.getElementById('lead-form-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Solicitar Apresentação Técnica
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] rounded-[var(--ui-radius-xl)] overflow-hidden border border-[var(--ui-border)] bg-[var(--ui-surface-subtle)]">
              <img
                src="/src/assets/images/hero_corporate_architecture_1797189339125.jpg"
                alt="Sede corporativa moderna com arquitetura em vidro e concreto"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Capacidades Numeradas (Bento Assimétrico) */}
      <section id="capacidades" className="px-6 lg:px-12 py-14">
        <div className="max-w-6xl mx-auto flex flex-col gap-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--ui-text)] tracking-tight [text-wrap:balance]">
              Arquitetura pensada para equipes financeiras e de engenharia.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <Card padding="lg" className="lg:col-span-2 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-mono text-[var(--ui-primary)]">01. Conciliação</span>
                <h3 className="text-xl font-semibold text-[var(--ui-text)]">
                  Baixa automática de extratos e boletos em tempo real
                </h3>
                <p className="text-sm text-[var(--ui-text-secondary)] leading-relaxed max-w-xl">
                  Integração direta via Open Finance e CNAB para cruzar pagamentos recebidos com notas fiscais emitidas sem intervenção manual.
                </p>
              </div>
              <div className="flex items-center gap-6 pt-4 border-t border-[var(--ui-border)] text-xs text-[var(--ui-text-muted)]">
                <span>Latência média: 1,8s</span>
                <span aria-hidden="true">·</span>
                <span>14 bancos homologados</span>
              </div>
            </Card>

            <Card padding="lg" className="flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-mono text-[var(--ui-primary)]">02. Governança</span>
                <h3 className="text-lg font-semibold text-[var(--ui-text)]">
                  Alçadas de aprovação auditáveis
                </h3>
                <p className="text-sm text-[var(--ui-text-secondary)] leading-relaxed">
                  Exija dupla assinatura acima de valores configurados por centro de custo.
                </p>
              </div>
              <Workflow className="h-5 w-5 text-[var(--ui-text-muted)]" aria-hidden="true" />
            </Card>

            <Card id="seguranca" padding="lg" className="flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-mono text-[var(--ui-primary)]">03. Conformidade</span>
                <h3 className="text-lg font-semibold text-[var(--ui-text)]">
                  Trilha imutável e controle LGPD
                </h3>
                <p className="text-sm text-[var(--ui-text-secondary)] leading-relaxed">
                  Registros assinados para auditorias externas e permissões granulares por perfil.
                </p>
              </div>
              <Shield className="h-5 w-5 text-[var(--ui-text-muted)]" aria-hidden="true" />
            </Card>

            <Card id="resultados" padding="lg" className="lg:col-span-2 bg-[var(--ui-surface)] flex flex-col justify-between gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <div className="text-3xl font-bold font-mono tabular-nums text-[var(--ui-text)]">
                    +38%
                  </div>
                  <p className="text-xs text-[var(--ui-text-muted)] mt-1">
                    Redução no tempo de fechamento contábil mensal em 90 dias de uso.
                  </p>
                </div>
                <div>
                  <div className="text-3xl font-bold font-mono tabular-nums text-[var(--ui-text)]">
                    R$ 4,2M
                  </div>
                  <p className="text-xs text-[var(--ui-text-muted)] mt-1">
                    Volume médio conciliado diariamente por cliente corporativo.
                  </p>
                </div>
              </div>
              <blockquote className="pt-4 border-t border-[var(--ui-border)] text-sm text-[var(--ui-text-secondary)]">
                “Substituímos quatro planilhas semanais por uma única visão consolidada de caixa em menos de três semanas.”
                <footer className="mt-2 text-xs font-medium text-[var(--ui-text)]">
                  Marcelo Tavares — Diretor Financeiro, Grupo Atlântico
                </footer>
              </blockquote>
            </Card>
          </div>
        </div>
      </section>

      {/* Captura de Lead */}
      <section id="lead-form-section" className="px-6 lg:px-12 py-12 bg-[var(--ui-surface)] border-t border-[var(--ui-border)]">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 flex flex-col gap-3">
            <h2 className="text-2xl font-semibold text-[var(--ui-text)]">
              Converse com um especialista
            </h2>
            <p className="text-sm text-[var(--ui-text-secondary)] leading-relaxed">
              Receba um ambiente de testes configurado com a estrutura da sua empresa em até 24 horas.
            </p>
            <div className="flex items-center gap-2 text-xs text-[var(--ui-text-muted)] pt-2">
              <Building className="h-4 w-4" aria-hidden="true" />
              <span>Atendimento dedicado para operações acima de 20 colaboradores.</span>
            </div>
          </div>

          <div className="md:col-span-7">
            <Card padding="lg">
              {submitted ? (
                <Alert
                  type="success"
                  title="Solicitação enviada com sucesso"
                  description="Enviamos os detalhes da agenda para o seu e-mail corporativo."
                  action={
                    <Button
                      size="sm"
                      variant="outline"
                      color="neutral"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                    >
                      Enviar outra solicitação
                    </Button>
                  }
                />
              ) : (
                <form onSubmit={handleLeadSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Nome completo"
                      required
                      placeholder="Seu nome"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                    <Input
                      label="E-mail corporativo"
                      required
                      type="email"
                      placeholder="voce@empresa.com.br"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      errorText={emailError}
                    />
                  </div>
                  <Textarea
                    label="Cenário atual"
                    rows={3}
                    placeholder="Conte brevemente quantas contas bancárias ou ERPs você integra hoje."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                  <div className="flex justify-end">
                    <Button type="submit" rightIcon={<CheckCircle2 className="h-4 w-4" />}>
                      Enviar Solicitação
                    </Button>
                  </div>
                </form>
              )}
            </Card>
          </div>
        </div>
      </section>

      {/* Footer Discreto */}
      <footer className="px-6 lg:px-12 py-6 border-t border-[var(--ui-border)] flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--ui-text-muted)]">
        <span>NovaInfra Tecnologia Financeira S.A. · São Paulo, Brasil</span>
        <div className="flex items-center gap-6">
          <a href="#privacidade" onClick={(e) => e.preventDefault()} className="hover:text-[var(--ui-text)]">
            Privacidade
          </a>
          <a href="#termos" onClick={(e) => e.preventDefault()} className="hover:text-[var(--ui-text)]">
            Termos de Serviço
          </a>
        </div>
      </footer>
    </div>
  );
}
