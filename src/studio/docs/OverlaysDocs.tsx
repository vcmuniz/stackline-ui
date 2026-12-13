import React, { useState } from 'react';
import { Button, Drawer, Input, Modal, Select, useToast } from '../../lib';
import { DocSection, type PropRow } from './DocPrimitives';

/* ==========================================================================
   Modal
   ========================================================================== */
export const MODAL_PROPS: PropRow[] = [
  { name: 'open / onClose', type: 'boolean / () => void', description: 'Controla visibilidade e fechamento (Esc ou clique externo).' },
  { name: 'title / description', type: 'string', description: 'Cabeçalho acessível vinculado por aria-labelledby e aria-describedby.' },
  { name: 'size', type: "'sm' | 'md' | 'lg' | 'xl'", defaultValue: "'md'", description: 'Largura máxima da caixa de diálogo.' },
  { name: 'footer', type: 'ReactNode', description: 'Barra inferior opcional para botões de confirmação.' },
];

export function ModalDocPage() {
  const { toast } = useToast();
  const [openSize, setOpenSize] = useState<'sm' | 'md' | 'lg' | 'xl' | null>(null);

  return (
    <DocSection
      title="Tamanhos (sm, md, lg, xl) e Rodapé de Ações"
      description="Abra qualquer variação abaixo. Todas respondem à tecla Escape e clique no fundo."
      code={`<Modal
  open={open}
  onClose={() => setOpen(false)}
  size="md"
  title="Confirmar Operação"
  description="Esta ação atualizará as permissões imediatamente."
  footer={
    <>
      <Button variant="ghost" color="neutral" onClick={() => setOpen(false)}>Cancelar</Button>
      <Button onClick={handleConfirm}>Confirmar</Button>
    </>
  }
>
  Conteúdo da janela modal...
</Modal>`}
    >
      <div className="flex flex-wrap gap-3">
        {(['sm', 'md', 'lg', 'xl'] as const).map((sz) => (
          <Button
            key={sz}
            variant={sz === 'md' ? 'solid' : 'outline'}
            color={sz === 'md' ? 'primary' : 'neutral'}
            onClick={() => setOpenSize(sz)}
          >
            Abrir Modal ({sz})
          </Button>
        ))}
      </div>

      <Modal
        open={Boolean(openSize)}
        onClose={() => setOpenSize(null)}
        size={openSize || 'md'}
        title={`Janela Modal — Tamanho ${openSize || 'md'}`}
        description="Exemplo completo com cabeçalho, conteúdo rolável e rodapé."
        footer={
          <>
            <Button variant="ghost" color="neutral" onClick={() => setOpenSize(null)}>
              Cancelar
            </Button>
            <Button
              onClick={() => {
                setOpenSize(null);
                toast({ title: 'Confirmado via Modal', type: 'success' });
              }}
            >
              Salvar e Fechar
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <p className="leading-relaxed">
            Este modal demonstra o tamanho <code className="font-mono text-xs">{openSize}</code>. Pressione{' '}
            <kbd className="px-1.5 py-0.5 text-xs font-mono rounded bg-[var(--ui-surface-subtle)] border border-[var(--ui-border)]">
              Esc
            </kbd>{' '}
            ou clique fora para fechar.
          </p>
          <Input label="Campo de Exemplo" placeholder="Digite algo para testar foco..." />
        </div>
      </Modal>
    </DocSection>
  );
}

/* ==========================================================================
   Drawer
   ========================================================================== */
export const DRAWER_PROPS: PropRow[] = [
  { name: 'open / onClose', type: 'boolean / () => void', description: 'Controla abertura e fechamento.' },
  { name: 'side', type: "'right' | 'left'", defaultValue: "'right'", description: 'Lado da tela em que o painel desliza.' },
  { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Largura máxima do painel lateral.' },
  { name: 'title / description', type: 'string', description: 'Cabeçalho com botão de fechar acessível.' },
  { name: 'footer', type: 'ReactNode', description: 'Área fixa inferior para ações.' },
];

export function DrawerDocPage() {
  const { toast } = useToast();
  const [config, setConfig] = useState<{ side: 'left' | 'right'; size: 'sm' | 'md' | 'lg' } | null>(null);

  return (
    <DocSection
      title="Lados (Esquerda / Direita) e Tamanhos (sm, md, lg)"
      description="Ideal para formulários de edição rápida, filtros avançados ou inspeção de detalhes."
      code={`<Drawer open={open} onClose={() => setOpen(false)} side="right" size="md" title="Editar Registro">
  ...
</Drawer>`}
    >
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => setConfig({ side: 'right', size: 'md' })}>
          Drawer Direita (md)
        </Button>
        <Button
          variant="outline"
          color="neutral"
          onClick={() => setConfig({ side: 'left', size: 'sm' })}
        >
          Drawer Esquerda (sm)
        </Button>
        <Button
          variant="outline"
          color="neutral"
          onClick={() => setConfig({ side: 'right', size: 'lg' })}
        >
          Drawer Largo (lg)
        </Button>
      </div>

      <Drawer
        open={Boolean(config)}
        onClose={() => setConfig(null)}
        side={config?.side || 'right'}
        size={config?.size || 'md'}
        title={`Drawer (${config?.side} · ${config?.size})`}
        description="Painel lateral acessível com área de rolagem independente."
        footer={
          <>
            <Button variant="ghost" color="neutral" onClick={() => setConfig(null)}>
              Fechar
            </Button>
            <Button
              onClick={() => {
                setConfig(null);
                toast({ title: 'Alterações aplicadas', type: 'success' });
              }}
            >
              Aplicar
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <Input label="Identificador" defaultValue="CFG-904" />
          <Select
            label="Região"
            value="br"
            onChange={() => {}}
            options={[
              { value: 'br', label: 'Brasil (sa-east-1)' },
              { value: 'us', label: 'EUA Leste (us-east-1)' },
            ]}
          />
        </div>
      </Drawer>
    </DocSection>
  );
}
