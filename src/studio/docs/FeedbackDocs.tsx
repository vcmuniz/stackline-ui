import React, { useState } from 'react';
import { FolderSearch, Plus } from 'lucide-react';
import {
  Alert,
  Avatar,
  AvatarGroup,
  Button,
  EmptyState,
  Progress,
  Skeleton,
  useToast,
} from '../../lib';
import { DocSection, type PropRow } from './DocPrimitives';

/* ==========================================================================
   Alert
   ========================================================================== */
export const ALERT_PROPS: PropRow[] = [
  { name: 'type', type: "'info' | 'success' | 'warning' | 'danger'", defaultValue: "'info'", description: 'Define ícone, cor e role ARIA (status ou alert).' },
  { name: 'title / description', type: 'string / ReactNode', description: 'Cabeçalho e texto explicativo.' },
  { name: 'closable / onClose', type: 'boolean / () => void', description: 'Permite dispensar o alerta.' },
  { name: 'action', type: 'ReactNode', description: 'Slot para botão de ação complementar.' },
];

export function AlertDocPage() {
  const { toast } = useToast();
  const [visible, setVisible] = useState(true);

  return (
    <>
      <DocSection
        title="Todos os 4 Tipos Semânticos"
        description="Bordas sutis em todo o contorno com ícone dedicado e contraste garantido nos modos claro e escuro."
        code={`<Alert type="info" title="Informação" description="..." />
<Alert type="success" title="Sucesso" description="..." />
<Alert type="warning" title="Atenção" description="..." />
<Alert type="danger" title="Erro" description="..." />`}
      >
        <div className="flex flex-col gap-3">
          <Alert type="info" title="Atualização disponível" description="A versão 1.2 inclui novos atalhos de teclado na tabela." />
          <Alert type="success" title="Backup concluído" description="Todos os registros foram sincronizados com sucesso." />
          <Alert type="warning" title="Uso próximo do limite" description="Você utilizou 88% da cota mensal de requisições." />
          <Alert type="danger" title="Falha na integração" description="Não foi possível validar o token informado." />
        </div>
      </DocSection>

      <DocSection
        title="Com Ação e Fechamento (closable)"
        description="Combine botões de ação direta ou permita que o usuário dispense o aviso."
        code={`<Alert
  type="warning"
  title="Revisão pendente"
  description="Existem 3 faturas aguardando aprovação."
  closable
  onClose={() => setVisible(false)}
  action={<Button size="sm" variant="outline" color="warning">Revisar Agora</Button>}
/>`}
      >
        {visible ? (
          <Alert
            type="warning"
            title="Revisão pendente de faturas"
            description="Existem 3 documentos aguardando aprovação da controladoria."
            closable
            onClose={() => setVisible(false)}
            action={
              <Button
                size="sm"
                variant="outline"
                color="warning"
                onClick={() => toast({ title: 'Abrindo fila de aprovação' })}
              >
                Revisar Agora
              </Button>
            }
          />
        ) : (
          <Button size="sm" variant="outline" color="neutral" onClick={() => setVisible(true)}>
            Reexibir Alerta
          </Button>
        )}
      </DocSection>
    </>
  );
}

/* ==========================================================================
   Progress & Skeleton
   ========================================================================== */
export const PROGRESS_SKELETON_PROPS: PropRow[] = [
  { name: 'Progress.value / max', type: 'number / number', defaultValue: '— / 100', description: 'Progresso atual e máximo.' },
  { name: 'Progress.color', type: 'ComponentColor', defaultValue: "'primary'", description: 'Cor da barra de preenchimento.' },
  { name: 'Progress.size', type: "'sm' | 'md'", defaultValue: "'md'", description: 'Espessura da barra.' },
  { name: 'Progress.showValue', type: 'boolean', defaultValue: 'false', description: 'Mostra porcentagem em algarismos tabulares.' },
  { name: 'Skeleton.className', type: 'string', description: 'Dimensões e formato (ex: h-10 w-10 rounded-full).' },
];

export function ProgressSkeletonDocPage() {
  const [val, setVal] = useState(64);

  return (
    <>
      <DocSection
        title="Progress — Cores, Tamanhos e Controle ao Vivo"
        description="Implementa role='progressbar' com aria-valuenow."
        code={`<Progress label="Envio de arquivos" value={64} showValue color="primary" />
<Progress size="sm" value={90} color="success" />`}
      >
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <label htmlFor="prog-slider" className="text-xs font-medium text-[var(--ui-text-secondary)]">
              Ajustar valor ({val}%):
            </label>
            <input
              id="prog-slider"
              type="range"
              min={0}
              max={100}
              value={val}
              onChange={(e) => setVal(Number(e.target.value))}
              className="w-48 accent-[var(--ui-primary)]"
            />
          </div>
          <Progress label="Primário (md)" value={val} showValue color="primary" />
          <Progress label="Sucesso (sm)" value={val} showValue color="success" size="sm" />
          <Progress label="Atenção (sm)" value={Math.min(100, val + 12)} showValue color="warning" size="sm" />
          <Progress label="Cor Hex (#7c3aed)" value={val} showValue color="#7c3aed" />
        </div>
      </DocSection>

      <DocSection
        title="Skeleton — Placeholders de Carregamento"
        description="Componha esqueletos para perfis, textos, botões e cartões."
        code={`<div className="flex items-center gap-3">
  <Skeleton className="h-10 w-10 rounded-full" />
  <div className="space-y-2">
    <Skeleton className="h-3.5 w-44" />
    <Skeleton className="h-3 w-28" />
  </div>
</div>`}
      >
        <div className="flex flex-col gap-4 max-w-md">
          <div className="flex items-center gap-3">
            <Skeleton className="h-11 w-11 rounded-full shrink-0" />
            <div className="flex-1 flex flex-col gap-2">
              <Skeleton className="h-3.5 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
          <Skeleton className="h-24 w-full rounded-[var(--ui-radius-md)]" />
        </div>
      </DocSection>
    </>
  );
}

/* ==========================================================================
   Avatar & AvatarGroup
   ========================================================================== */
export const AVATAR_PROPS: PropRow[] = [
  { name: 'src', type: 'string', description: 'URL da imagem. Se falhar, exibe iniciais automaticamente.' },
  { name: 'alt', type: 'string', description: 'Nome completo usado para acessibilidade e geração de iniciais.' },
  { name: 'initials', type: 'string', description: 'Sobrescreve as iniciais geradas automaticamente.' },
  { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Diâmetro (32px, 40px ou 48px).' },
];

export function AvatarDocPage() {
  return (
    <>
      <DocSection
        title="Tamanhos, Imagem e Fallback Automático de Iniciais"
        description="Se a imagem não existir ou falhar ao carregar, as iniciais são renderizadas sem quebrar o layout."
        code={`<Avatar src="/foto.jpg" alt="Ana Souza" size="lg" />
<Avatar alt="Beatriz Oliveira" size="md" />
<Avatar alt="Equipe" initials="EQ" size="sm" />`}
      >
        <div className="flex flex-wrap items-center gap-5">
          <Avatar src="/src/assets/images/avatar_exec_ana_1797189339580.jpg" alt="Ana Souza" size="sm" />
          <Avatar src="/src/assets/images/avatar_exec_ana_1797189339580.jpg" alt="Ana Souza" size="md" />
          <Avatar src="/src/assets/images/avatar_dev_lucas_1797189341035.jpg" alt="Lucas Mendes" size="lg" />
          <Avatar alt="Beatriz Oliveira" size="md" />
          <Avatar alt="Rafael Costa" initials="RC" size="lg" />
        </div>
      </DocSection>

      <DocSection
        title="AvatarGroup — Empilhamento de Equipe"
        description="Agrupa participantes com anel de separação automático adaptado ao fundo."
        code={`<AvatarGroup>
  <Avatar src="..." alt="Ana" size="md" />
  <Avatar src="..." alt="Lucas" size="md" />
  <Avatar alt="Maria Silva" size="md" />
</AvatarGroup>`}
      >
        <AvatarGroup>
          <Avatar src="/src/assets/images/avatar_exec_ana_1797189339580.jpg" alt="Ana Souza" size="md" />
          <Avatar src="/src/assets/images/avatar_dev_lucas_1797189341035.jpg" alt="Lucas Mendes" size="md" />
          <Avatar alt="Beatriz Oliveira" size="md" />
          <Avatar alt="Rafael Costa" size="md" />
          <Avatar alt="Mais 4" initials="+4" size="md" />
        </AvatarGroup>
      </DocSection>
    </>
  );
}

/* ==========================================================================
   EmptyState
   ========================================================================== */
export const EMPTYSTATE_PROPS: PropRow[] = [
  { name: 'title', type: 'string', description: 'Título principal do estado vazio.' },
  { name: 'description', type: 'string', description: 'Explicação clara do que fazer em seguida.' },
  { name: 'icon', type: 'ReactNode', description: 'Ícone personalizado substituindo a pasta padrão.' },
  { name: 'action', type: 'ReactNode', description: 'Botão de chamada principal para popular os dados.' },
];

export function EmptyStateDocPage() {
  const { toast } = useToast();

  return (
    <DocSection
      title="Padrão e Customizado com Ação"
      description="Essencial para tabelas filtradas sem resultados, caixas vazias ou primeiros acessos."
      code={`<EmptyState
  icon={<FolderSearch className="h-5 w-5" />}
  title="Nenhum relatório encontrado"
  description="Crie o primeiro relatório ou limpe os filtros atuais."
  action={<Button size="sm">Criar Relatório</Button>}
/>`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 divide-y md:divide-y-0 md:divide-x divide-[var(--ui-border)]">
        <EmptyState
          title="Caixa de entrada vazia"
          description="Quando novas solicitações chegarem, elas aparecerão listadas aqui."
        />
        <EmptyState
          icon={<FolderSearch className="h-5 w-5" />}
          title="Nenhum projeto localizado"
          description="Tente ajustar sua busca ou cadastre um novo projeto agora."
          action={
            <Button
              size="sm"
              leftIcon={<Plus className="h-3.5 w-3.5" />}
              onClick={() => toast({ title: 'Novo projeto iniciado', type: 'success' })}
            >
              Criar Primeiro Projeto
            </Button>
          }
        />
      </div>
    </DocSection>
  );
}

/* ==========================================================================
   Toast
   ========================================================================== */
export const TOAST_PROPS: PropRow[] = [
  { name: 'title', type: 'string', description: 'Mensagem principal da notificação.' },
  { name: 'description', type: 'string', description: 'Texto complementar opcional.' },
  { name: 'type', type: "'info' | 'success' | 'warning' | 'danger'", defaultValue: "'info'", description: 'Define ícone semântico.' },
  { name: 'durationMs', type: 'number', defaultValue: '4000', description: 'Tempo até o fechamento automático em milissegundos.' },
];

export function ToastDocPage() {
  const { toast } = useToast();

  return (
    <DocSection
      title="Disparo de Notificações (useToast)"
      description="Empilha até 4 notificações acessíveis via aria-live='polite' no canto inferior direito."
      code={`const { toast } = useToast();

toast({
  title: 'Alterações salvas',
  description: 'Os dados foram sincronizados.',
  type: 'success',
  durationMs: 4000,
});`}
    >
      <div className="flex flex-wrap gap-3">
        <Button
          variant="soft"
          color="info"
          onClick={() =>
            toast({
              title: 'Sincronização em andamento',
              description: 'Os arquivos estão sendo indexados.',
              type: 'info',
            })
          }
        >
          Disparar Info
        </Button>
        <Button
          variant="soft"
          color="success"
          onClick={() =>
            toast({
              title: 'Registro salvo',
              description: 'As alterações já estão disponíveis para a equipe.',
              type: 'success',
            })
          }
        >
          Disparar Sucesso
        </Button>
        <Button
          variant="soft"
          color="warning"
          onClick={() =>
            toast({
              title: 'Sessão próxima de expirar',
              description: 'Salve o formulário antes de continuar.',
              type: 'warning',
            })
          }
        >
          Disparar Aviso
        </Button>
        <Button
          variant="soft"
          color="danger"
          onClick={() =>
            toast({
              title: 'Erro ao salvar',
              description: 'Verifique sua conexão e tente novamente.',
              type: 'danger',
            })
          }
        >
          Disparar Erro
        </Button>
        <Button
          variant="outline"
          color="neutral"
          onClick={() =>
            toast({
              title: 'Notificação rápida (1,5s)',
              type: 'info',
              durationMs: 1500,
            })
          }
        >
          Duração Curta (1.5s)
        </Button>
      </div>
    </DocSection>
  );
}
