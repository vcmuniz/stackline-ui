import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  MoreHorizontal,
  Plus,
  Settings,
  Trash2,
  UserPlus,
} from 'lucide-react';
import {
  Button,
  ButtonGroup,
  DropdownMenu,
  Select,
  Switch,
  Tooltip,
  useToast,
  type ButtonVariant,
  type ComponentColor,
  type ComponentSize,
} from '../../lib';
import { DocSection, type PropRow } from './DocPrimitives';

export const BUTTON_PROPS: PropRow[] = [
  { name: 'variant', type: "'solid' | 'outline' | 'soft' | 'ghost' | 'link'", defaultValue: "'solid'", description: 'Estilo visual do botão.' },
  { name: 'color', type: "'primary' | 'neutral' | 'success' | 'warning' | 'danger' | 'info' | string", defaultValue: "'primary'", description: 'Cor semântica ou código hex customizado.' },
  { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Altura e espaçamento interno do botão.' },
  { name: 'loading', type: 'boolean', defaultValue: 'false', description: 'Exibe spinner e define aria-busy.' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Impede interações e reduz opacidade.' },
  { name: 'leftIcon / rightIcon', type: 'ReactNode', description: 'Ícones posicionados à esquerda ou direita do texto.' },
  { name: 'fullWidth', type: 'boolean', defaultValue: 'false', description: 'Ocupa 100% da largura disponível.' },
];

export function ButtonDocPage() {
  const { toast } = useToast();
  const [variant, setVariant] = useState<ButtonVariant>('solid');
  const [color, setColor] = useState<ComponentColor>('primary');
  const [customHex, setCustomHex] = useState('#7c3aed');
  const [size, setSize] = useState<ComponentSize>('md');
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [fullWidth, setFullWidth] = useState(false);

  const variants: ButtonVariant[] = ['solid', 'outline', 'soft', 'ghost', 'link'];
  const colors: { key: ComponentColor; label: string }[] = [
    { key: 'primary', label: 'Primary' },
    { key: 'neutral', label: 'Neutral' },
    { key: 'success', label: 'Success' },
    { key: 'warning', label: 'Warning' },
    { key: 'danger', label: 'Danger' },
    { key: 'info', label: 'Info' },
  ];

  const activeColor = color === 'custom' ? customHex : color;

  return (
    <>
      <DocSection
        title="Playground Interativo"
        description="Teste combinações de variante, cor (inclusive hexadecimal customizado), tamanho e estados."
        code={`<Button
  variant="${variant}"
  color="${activeColor}"
  size="${size}"${loading ? '\n  loading' : ''}${disabled ? '\n  disabled' : ''}${fullWidth ? '\n  fullWidth' : ''}
  leftIcon={<Plus className="h-4 w-4" />}
>
  Executar Ação
</Button>`}
      >
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-5 border-b border-[var(--ui-border)]">
            <Select
              label="Variante"
              size="sm"
              value={variant}
              onChange={(v) => setVariant(v as ButtonVariant)}
              options={variants.map((v) => ({ value: v, label: v }))}
            />
            <Select
              label="Cor"
              size="sm"
              value={String(color)}
              onChange={(v) => setColor(v as ComponentColor)}
              options={[
                ...colors.map((c) => ({ value: String(c.key), label: c.label })),
                { value: 'custom', label: 'Hex Customizado' },
              ]}
            />
            <Select
              label="Tamanho"
              size="sm"
              value={size}
              onChange={(v) => setSize(v as ComponentSize)}
              options={[
                { value: 'sm', label: 'sm (32px)' },
                { value: 'md', label: 'md (40px)' },
                { value: 'lg', label: 'lg (44px)' },
              ]}
            />
            <div className="flex flex-col justify-end gap-2">
              {color === 'custom' && (
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={customHex}
                    onChange={(e) => setCustomHex(e.target.value)}
                    aria-label="Cor personalizada"
                    className="h-8 w-10 rounded border border-[var(--ui-border)] bg-transparent cursor-pointer"
                  />
                  <span className="text-xs font-mono text-[var(--ui-text-muted)]">{customHex}</span>
                </div>
              )}
              <div className="flex flex-wrap gap-4">
                <Switch checked={loading} onChange={setLoading} label="Loading" size="sm" />
                <Switch checked={disabled} onChange={setDisabled} label="Disabled" size="sm" />
                <Switch checked={fullWidth} onChange={setFullWidth} label="Full" size="sm" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center p-6 rounded-[var(--ui-radius-md)] bg-[var(--ui-bg)] border border-[var(--ui-border)]">
            <Button
              variant={variant}
              color={activeColor}
              size={size}
              loading={loading}
              disabled={disabled}
              fullWidth={fullWidth}
              leftIcon={<Plus className="h-4 w-4" />}
              onClick={() => toast({ title: 'Botão clicado', type: 'success' })}
            >
              Executar Ação
            </Button>
          </div>
        </div>
      </DocSection>

      <DocSection
        title="Matriz Completa: Variantes x Cores"
        description="Todas as 5 variantes combinadas com as 6 cores semânticas e uma cor hexadecimal direta."
        code={`<Button variant="solid" color="primary">Primary</Button>
<Button variant="outline" color="success">Success</Button>
<Button variant="soft" color="warning">Warning</Button>
<Button variant="ghost" color="danger">Danger</Button>
<Button variant="solid" color="#7c3aed">Custom Hex</Button>`}
      >
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--ui-border)] text-xs text-[var(--ui-text-muted)]">
                <th className="py-2 pr-4 font-medium">Cor</th>
                {variants.map((v) => (
                  <th key={v} className="py-2 px-2 font-mono font-medium">
                    {v}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--ui-border)]">
              {[...colors, { key: '#7c3aed', label: '#7c3aed' }].map((c) => (
                <tr key={String(c.key)}>
                  <td className="py-3 pr-4 text-xs font-mono text-[var(--ui-text-secondary)] whitespace-nowrap">
                    {c.label}
                  </td>
                  {variants.map((v) => (
                    <td key={v} className="py-3 px-2">
                      <Button variant={v} color={c.key} size="sm">
                        Botão
                      </Button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection
        title="Tamanhos, Ícones, Estados e ButtonGroup"
        description="Escala de tamanhos, uso com ícones, carregamento, desabilitado e agrupamento."
        code={`<Button size="sm">Pequeno</Button>
<Button size="md" leftIcon={<Download className="h-4 w-4" />}>Baixar</Button>
<Button size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>Continuar</Button>
<Button loading>Processando</Button>
<Button disabled>Indisponível</Button>

<ButtonGroup>
  <Button variant="outline" color="neutral">Dia</Button>
  <Button variant="outline" color="neutral">Semana</Button>
  <Button variant="outline" color="neutral">Mês</Button>
</ButtonGroup>`}
      >
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Tamanho sm</Button>
            <Button size="md">Tamanho md</Button>
            <Button size="lg">Tamanho lg</Button>
            <Button leftIcon={<Download className="h-4 w-4" />}>Ícone Esquerda</Button>
            <Button variant="outline" rightIcon={<ArrowRight className="h-4 w-4" />}>
              Ícone Direita
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button loading>Carregando</Button>
            <Button disabled>Desabilitado</Button>
            <ButtonGroup>
              <Button variant="outline" color="neutral" size="sm">
                Dia
              </Button>
              <Button variant="outline" color="neutral" size="sm">
                Semana
              </Button>
              <Button variant="outline" color="neutral" size="sm">
                Mês
              </Button>
            </ButtonGroup>
          </div>
        </div>
      </DocSection>
    </>
  );
}

export const TOOLTIP_DROPDOWN_PROPS: PropRow[] = [
  { name: 'Tooltip.content', type: 'string', description: 'Texto exibido ao passar o mouse ou focar via teclado.' },
  { name: 'Tooltip.position', type: "'top' | 'bottom'", defaultValue: "'top'", description: 'Direção de abertura em relação ao gatilho.' },
  { name: 'DropdownMenu.trigger', type: 'ReactNode', description: 'Elemento que abre o menu ao ser clicado.' },
  { name: 'DropdownMenu.items', type: 'DropdownItem[]', description: 'Lista de ações com ícone, atalho, disabled e danger.' },
  { name: 'DropdownMenu.align', type: "'left' | 'right'", defaultValue: "'right'", description: 'Alinhamento horizontal do menu suspenso.' },
];

export function TooltipDropdownDocPage() {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  return (
    <>
      <DocSection
        title="Tooltip — Posições e Foco de Teclado"
        description="Funciona tanto com mouse quanto com navegação por Tab usando aria-describedby."
        code={`<Tooltip content="Dica acima do elemento" position="top">
  <Button variant="outline" color="neutral">Posição Top</Button>
</Tooltip>
<Tooltip content="Dica abaixo do elemento" position="bottom">
  <Button variant="outline" color="neutral">Posição Bottom</Button>
</Tooltip>`}
      >
        <div className="flex flex-wrap items-center gap-4 py-4">
          <Tooltip content="Atalho: Ctrl + C" position="top">
            <Button
              variant="outline"
              color="neutral"
              leftIcon={copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              onClick={() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
            >
              {copied ? 'Copiado!' : 'Tooltip Top'}
            </Button>
          </Tooltip>
          <Tooltip content="Exibido abaixo do botão" position="bottom">
            <Button variant="soft" color="info">
              Tooltip Bottom
            </Button>
          </Tooltip>
        </div>
      </DocSection>

      <DocSection
        title="DropdownMenu — Alinhamentos, Atalhos e Ações Destrutivas"
        description="Suporta ícones, atalhos de teclado, itens desabilitados e fechamento automático por Escape."
        code={`<DropdownMenu
  align="left"
  trigger={<Button variant="outline" color="neutral">Ações</Button>}
  items={[
    { id: 'edit', label: 'Configurações', icon: <Settings className="h-3.5 w-3.5" />, shortcut: '⌘E', onSelect: () => {} },
    { id: 'invite', label: 'Convidar', icon: <UserPlus className="h-3.5 w-3.5" />, disabled: true, onSelect: () => {} },
    { id: 'del', label: 'Excluir', icon: <Trash2 className="h-3.5 w-3.5" />, danger: true, onSelect: () => {} },
  ]}
/>`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 py-2">
          <DropdownMenu
            align="left"
            trigger={
              <Button variant="outline" color="neutral" rightIcon={<MoreHorizontal className="h-4 w-4" />}>
                Alinhado à Esquerda
              </Button>
            }
            items={[
              {
                id: 'edit',
                label: 'Editar preferências',
                icon: <Settings className="h-3.5 w-3.5" />,
                shortcut: '⌘E',
                onSelect: () => toast({ title: 'Preferências abertas' }),
              },
              {
                id: 'invite',
                label: 'Convidar equipe (Bloqueado)',
                icon: <UserPlus className="h-3.5 w-3.5" />,
                disabled: true,
                onSelect: () => {},
              },
              {
                id: 'delete',
                label: 'Remover registro',
                icon: <Trash2 className="h-3.5 w-3.5" />,
                danger: true,
                onSelect: () => toast({ title: 'Registro removido', type: 'danger' }),
              },
            ]}
          />

          <DropdownMenu
            align="right"
            trigger={
              <Button rightIcon={<MoreHorizontal className="h-4 w-4" />}>
                Alinhado à Direita
              </Button>
            }
            items={[
              {
                id: 'dup',
                label: 'Duplicar item',
                shortcut: '⌘D',
                onSelect: () => toast({ title: 'Item duplicado', type: 'success' }),
              },
              {
                id: 'exp',
                label: 'Exportar JSON',
                shortcut: '⌘J',
                onSelect: () => toast({ title: 'Exportação pronta', type: 'info' }),
              },
            ]}
          />
        </div>
      </DocSection>
    </>
  );
}
