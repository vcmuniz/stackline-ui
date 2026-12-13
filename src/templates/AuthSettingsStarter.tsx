import React, { useState } from 'react';
import { Eye, EyeOff, KeyRound, Lock, Mail, User } from 'lucide-react';
import {
  Alert,
  Avatar,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Input,
  RadioGroup,
  SegmentedControl,
  Select,
  Switch,
  Tabs,
  useTheme,
  useToast,
} from '../lib';

export function AuthSettingsStarter() {
  const { toast } = useToast();
  const { theme, setMode } = useTheme();
  const [view, setView] = useState<'login' | 'settings'>('login');

  // Login state
  const [email, setEmail] = useState('lucas.mendes@empresa.com.br');
  const [password, setPassword] = useState('••••••••••');
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(true);

  // Settings state
  const [fullName, setFullName] = useState('Lucas Mendes');
  const [role, setRole] = useState('Arquiteto de Software');
  const [timezone, setTimezone] = useState('America/Sao_Paulo');
  const [digest, setDigest] = useState(true);
  const [twoFactor, setTwoFactor] = useState(true);
  const [accessLevel, setAccessLevel] = useState('standard');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Sessão autenticada',
      description: 'Alternando para o painel de configurações da conta.',
      type: 'success',
    });
    setView('settings');
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <div>
          <h2 className="text-base font-semibold text-[var(--ui-text)]">
            Kit Inicial: Autenticação &amp; Preferências de Conta
          </h2>
          <p className="text-xs text-[var(--ui-text-muted)]">
            Alterne entre a tela de login e o workspace de configurações para testar os fluxos.
          </p>
        </div>
        <SegmentedControl
          size="sm"
          value={view}
          onChange={(v) => setView(v as 'login' | 'settings')}
          options={[
            { value: 'login', label: 'Tela de Login' },
            { value: 'settings', label: 'Painel de Configurações' },
          ]}
        />
      </div>

      {view === 'login' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 border border-[var(--ui-border)] rounded-[var(--ui-radius-xl)] overflow-hidden bg-[var(--ui-surface)] min-h-[540px]">
          <div className="p-8 sm:p-12 flex flex-col justify-center max-w-md mx-auto w-full gap-6">
            <div>
              <div className="text-sm font-bold text-[var(--ui-primary)] font-display">
                Plataforma Central
              </div>
              <h1 className="text-2xl font-bold text-[var(--ui-text)] mt-2">
                Acessar sua conta
              </h1>
              <p className="text-sm text-[var(--ui-text-muted)] mt-1">
                Entre com suas credenciais corporativas para continuar.
              </p>
            </div>

            <form onSubmit={handleLogin} className="flex flex-col gap-4">
              <Input
                label="E-mail Corporativo"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                leftAddon={<Mail className="h-4 w-4" />}
              />

              <Input
                label="Senha"
                type={showPass ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                leftAddon={<Lock className="h-4 w-4" />}
                rightAddon={
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    aria-label={showPass ? 'Ocultar senha' : 'Mostrar senha'}
                    className="p-1 rounded hover:text-[var(--ui-text)]"
                  >
                    {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                }
              />

              <div className="flex items-center justify-between gap-2 pt-1">
                <Checkbox
                  checked={remember}
                  onChange={setRemember}
                  label="Manter conectado por 30 dias"
                />
              </div>

              <Button type="submit" fullWidth size="lg" className="mt-2">
                Entrar no Painel
              </Button>
            </form>
          </div>

          <div className="hidden lg:flex flex-col justify-between p-10 bg-[var(--ui-surface-subtle)] border-l border-[var(--ui-border)]">
            <div className="text-xs font-mono text-[var(--ui-text-muted)]">
              Controle de Acesso Unificado
            </div>
            <div className="flex flex-col gap-4 max-w-md">
              <blockquote className="text-lg font-medium text-[var(--ui-text)] leading-relaxed">
                “Com os templates de autenticação e configurações já padronizados, reduzimos o tempo de entrega de novos módulos internos pela metade.”
              </blockquote>
              <div className="flex items-center gap-3 pt-2">
                <Avatar
                  src="/src/assets/images/avatar_dev_lucas_1797189341035.jpg"
                  alt="Lucas Mendes"
                  size="md"
                />
                <div>
                  <div className="text-sm font-semibold text-[var(--ui-text)]">Lucas Mendes</div>
                  <div className="text-xs text-[var(--ui-text-muted)]">
                    Arquiteto de Sistemas · Grupo Meridian
                  </div>
                </div>
              </div>
            </div>
            <div className="text-xs text-[var(--ui-text-muted)]">
              Autenticação protegida por políticas de sessão e MFA.
            </div>
          </div>
        </div>
      ) : (
        <Card padding="lg" className="bg-[var(--ui-bg)]">
          <div className="max-w-3xl mx-auto flex flex-col gap-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Avatar
                  src="/src/assets/images/avatar_dev_lucas_1797189341035.jpg"
                  alt={fullName}
                  size="lg"
                />
                <div>
                  <h1 className="text-xl font-semibold text-[var(--ui-text)]">{fullName}</h1>
                  <p className="text-xs text-[var(--ui-text-muted)]">
                    {role} · {email}
                  </p>
                </div>
              </div>
              <Button variant="outline" color="neutral" size="sm" onClick={() => setView('login')}>
                Sair
              </Button>
            </div>

            <Tabs
              items={[
                {
                  id: 'profile',
                  label: 'Perfil Geral',
                  icon: <User className="h-4 w-4" />,
                  content: (
                    <Card padding="lg" className="flex flex-col gap-5">
                      <CardHeader className="pb-2">
                        <div>
                          <CardTitle>Dados Pessoais</CardTitle>
                          <CardDescription>Informações exibidas para sua organização.</CardDescription>
                        </div>
                      </CardHeader>
                      <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                          label="Nome Completo"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                        />
                        <Input
                          label="Cargo / Função"
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                        />
                        <Select
                          label="Fuso Horário"
                          value={timezone}
                          onChange={setTimezone}
                          options={[
                            { value: 'America/Sao_Paulo', label: 'Brasília (GMT-3)' },
                            { value: 'America/Manaus', label: 'Manaus (GMT-4)' },
                            { value: 'Europe/Lisbon', label: 'Lisboa (GMT+0)' },
                          ]}
                        />
                      </CardContent>
                      <div className="flex justify-end pt-2">
                        <Button
                          onClick={() =>
                            toast({
                              title: 'Perfil atualizado',
                              description: 'Alterações gravadas com sucesso.',
                              type: 'success',
                            })
                          }
                        >
                          Salvar Perfil
                        </Button>
                      </div>
                    </Card>
                  ),
                },
                {
                  id: 'appearance',
                  label: 'Aparência & Alertas',
                  content: (
                    <Card padding="lg" className="flex flex-col gap-5">
                      <Switch
                        checked={theme.mode === 'dark'}
                        onChange={(isDark) => setMode(isDark ? 'dark' : 'light')}
                        label="Modo Escuro Nativo"
                        description="Alterna a classe .dark e as variáveis CSS de superfície."
                      />
                      <Switch
                        checked={digest}
                        onChange={setDigest}
                        label="Resumo Semanal por E-mail"
                        description="Receba métricas consolidadas toda segunda-feira."
                      />
                      <RadioGroup
                        label="Nível de Notificação"
                        value={accessLevel}
                        onChange={setAccessLevel}
                        options={[
                          { value: 'standard', label: 'Apenas eventos críticos e menções' },
                          { value: 'all', label: 'Todas as atualizações do workspace' },
                        ]}
                      />
                    </Card>
                  ),
                },
                {
                  id: 'security',
                  label: 'Segurança',
                  icon: <KeyRound className="h-4 w-4" />,
                  content: (
                    <Card padding="lg" className="flex flex-col gap-5">
                      <Alert
                        type="info"
                        title="Autenticação em Dois Fatores (2FA)"
                        description="Proteja acessos administrativos exigindo código temporário no login."
                      />
                      <Switch
                        checked={twoFactor}
                        onChange={setTwoFactor}
                        label="Exigir 2FA neste dispositivo"
                        description="Recomendado para contas com permissão financeira."
                      />
                    </Card>
                  ),
                },
              ]}
            />
          </div>
        </Card>
      )}
    </div>
  );
}
