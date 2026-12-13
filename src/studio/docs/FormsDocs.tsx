import React, { useState } from 'react';
import { Eye, EyeOff, Globe, Lock, Mail, Search } from 'lucide-react';
import {
  Checkbox,
  Input,
  RadioGroup,
  SegmentedControl,
  Select,
  Switch,
  Textarea,
  type ComponentSize,
} from '../../lib';
import { DocSection, type PropRow } from './DocPrimitives';

export const INPUT_PROPS: PropRow[] = [
  { name: 'label', type: 'string', description: 'Rótulo acessível vinculado automaticamente via htmlFor.' },
  { name: 'status', type: "'default' | 'error' | 'success'", defaultValue: "'default'", description: 'Define borda e cor da mensagem auxiliar.' },
  { name: 'errorText / helperText', type: 'string', description: 'Mensagem associada por aria-describedby.' },
  { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Altura do campo de entrada.' },
  { name: 'leftAddon / rightAddon', type: 'ReactNode', description: 'Ícones, prefixos ou botões embutidos.' },
  { name: 'clearable', type: 'boolean', defaultValue: 'false', description: 'Exibe botão para limpar o valor digitado.' },
];

export function InputDocPage() {
  const [clearVal, setClearVal] = useState('Pesquisa ativa');
  const [pass, setPass] = useState('segredo123');
  const [showPass, setShowPass] = useState(false);

  return (
    <>
      <DocSection
        title="Tamanhos e Complementos (Addons)"
        description="Campos nos três tamanhos padrão, com ícones à esquerda, sufixos e botão de limpeza."
        code={`<Input size="sm" label="Pequeno (sm)" placeholder="Digite aqui..." />
<Input size="md" label="Médio (md)" leftAddon={<Mail className="h-4 w-4" />} placeholder="voce@empresa.com" />
<Input size="lg" label="Grande (lg)" leftAddon={<Globe className="h-4 w-4" />} rightAddon=".com.br" />
<Input label="Campo Limpável" value={val} onChange={...} clearable onClear={() => setVal('')} />`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Input size="sm" label="Tamanho Pequeno (sm)" placeholder="Código SKU" />
          <Input
            size="md"
            label="Tamanho Médio (md) com Ícone"
            leftAddon={<Mail className="h-4 w-4" />}
            placeholder="nome@empresa.com.br"
          />
          <Input
            size="lg"
            label="Tamanho Grande (lg) com Prefixo e Sufixo"
            leftAddon={<Globe className="h-4 w-4" />}
            rightAddon={<span className="text-xs font-mono">.com.br</span>}
            placeholder="sua-empresa"
          />
          <Input
            label="Com Botão Limpar (clearable)"
            value={clearVal}
            onChange={(e) => setClearVal(e.target.value)}
            clearable
            onClear={() => setClearVal('')}
            leftAddon={<Search className="h-4 w-4" />}
          />
        </div>
      </DocSection>

      <DocSection
        title="Estados de Validação, Senha e Desabilitado"
        description="Feedback visual + textual acessível para sucesso, erro, obrigatório e campo bloqueado."
        code={`<Input label="Validado" status="success" defaultValue="CNPJ verificado" helperText="Cadastro ativo na Receita." />
<Input label="Com Erro" required defaultValue="abc" errorText="Formato de documento inválido." />
<Input label="Desabilitado" disabled defaultValue="Somente leitura" />`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Input
            label="Estado de Sucesso"
            status="success"
            defaultValue="12.345.678/0001-90"
            helperText="CNPJ validado com sucesso."
          />
          <Input
            label="Estado de Erro (Obrigatório)"
            required
            defaultValue="email-invalido"
            errorText="Informe um endereço de e-mail válido."
          />
          <Input
            label="Senha com Alternância"
            type={showPass ? 'text' : 'password'}
            value={pass}
            onChange={(e) => setPass(e.target.value)}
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
          <Input label="Campo Desabilitado" disabled defaultValue="Registro bloqueado" />
        </div>
      </DocSection>

      <DocSection
        title="Textarea — Texto Multilinha"
        description="Suporta rótulo, estado de erro, texto de ajuda e número de linhas configurável."
        code={`<Textarea label="Descrição" rows={4} placeholder="Escreva os detalhes..." helperText="Máximo 500 caracteres." />
<Textarea label="Com Erro" rows={3} errorText="Campo obrigatório." />`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Textarea
            label="Descrição Detalhada"
            rows={3}
            placeholder="Descreva os requisitos do projeto..."
            helperText="Suporta redimensionamento vertical."
          />
          <Textarea
            label="Observação com Erro"
            rows={3}
            defaultValue=""
            errorText="Preencha a justificativa antes de enviar."
          />
        </div>
      </DocSection>
    </>
  );
}

export const SELECT_PROPS: PropRow[] = [
  { name: 'options', type: 'SelectOption[]', description: 'Lista de { value, label, description?, disabled? }.' },
  { name: 'value / onChange', type: 'string / (val: string) => void', description: 'Valor selecionado controlado.' },
  { name: 'searchable', type: 'boolean', defaultValue: 'false', description: 'Habilita campo de busca interna na lista.' },
  { name: 'clearable', type: 'boolean', defaultValue: 'false', description: 'Permite limpar a seleção atual.' },
  { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Altura do gatilho.' },
  { name: 'disabled / errorText', type: 'boolean / string', description: 'Desabilita seleção ou exibe erro de validação.' },
];

export function SelectDocPage() {
  const [basic, setBasic] = useState('sp');
  const [searchVal, setSearchVal] = useState('eng');
  const [sizeVal, setSizeVal] = useState<ComponentSize>('md');

  const cities = [
    { value: 'sp', label: 'São Paulo', description: 'Matriz — Sudeste' },
    { value: 'rj', label: 'Rio de Janeiro', description: 'Filial Leste' },
    { value: 'bh', label: 'Belo Horizonte', description: 'Centro Tecnológico' },
    { value: 'cwb', label: 'Curitiba', description: 'Operações Sul' },
    { value: 'poa', label: 'Porto Alegre', description: 'Unidade indisponível', disabled: true },
  ];

  return (
    <>
      <DocSection
        title="Padrão, Busca Integrada e Limpeza"
        description="Navegação por setas (↑/↓), Enter para confirmar e Escape para fechar."
        code={`<Select label="Cidade" value={val} onChange={setVal} options={cities} />
<Select label="Com Busca e Limpar" searchable clearable value={val} onChange={setVal} options={cities} />`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Select
            label="Select Padrão (com descrição e item desabilitado)"
            value={basic}
            onChange={setBasic}
            options={cities}
            helperText="Porto Alegre está marcado como disabled."
          />
          <Select
            label="Com Busca Interna e Botão Limpar"
            searchable
            clearable
            value={searchVal}
            onChange={setSearchVal}
            options={[
              { value: 'eng', label: 'Engenharia de Plataforma' },
              { value: 'prod', label: 'Gestão de Produto' },
              { value: 'fin', label: 'Controladoria Financeira' },
              { value: 'design', label: 'Design Systems' },
              { value: 'sec', label: 'Segurança da Informação' },
            ]}
          />
        </div>
      </DocSection>

      <DocSection
        title="Tamanhos e Estados (Erro / Desabilitado)"
        description="Variações de altura, validação e bloqueio."
        code={`<Select size="sm" ... />
<Select errorText="Selecione uma opção válida." ... />
<Select disabled ... />`}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Select
            label="Tamanho (sm / md / lg)"
            size={sizeVal}
            value={sizeVal}
            onChange={(v) => setSizeVal(v as ComponentSize)}
            options={[
              { value: 'sm', label: 'Pequeno (sm)' },
              { value: 'md', label: 'Médio (md)' },
              { value: 'lg', label: 'Grande (lg)' },
            ]}
          />
          <Select
            label="Estado de Erro"
            value=""
            onChange={() => {}}
            errorText="Campo obrigatório para continuar."
            options={cities}
          />
          <Select
            label="Desabilitado"
            disabled
            value="sp"
            onChange={() => {}}
            options={cities}
          />
        </div>
      </DocSection>
    </>
  );
}

export const CHECKBOX_PROPS: PropRow[] = [
  { name: 'checked', type: 'boolean', defaultValue: 'false', description: 'Estado marcado/desmarcado.' },
  { name: 'indeterminate', type: 'boolean', defaultValue: 'false', description: 'Estado parcial para seleção em grupo.' },
  { name: 'color', type: 'ComponentColor', defaultValue: "'primary'", description: 'Cor do marcador (semântica ou hex).' },
  { name: 'label / description', type: 'string', description: 'Título e texto explicativo associado.' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Bloqueia alteração.' },
];

export function CheckboxDocPage() {
  const [items, setItems] = useState([true, false, true]);
  const allChecked = items.every(Boolean);
  const someChecked = items.some(Boolean) && !allChecked;

  return (
    <>
      <DocSection
        title="Estados Básicos e Seleção Indeterminada"
        description="Exemplo interativo de checkbox pai com estado indeterminado automático."
        code={`<Checkbox
  checked={allChecked}
  indeterminate={someChecked}
  onChange={(checked) => setAll(checked)}
  label="Selecionar todas as permissões"
/>`}
      >
        <div className="flex flex-col gap-4">
          <Checkbox
            checked={allChecked}
            indeterminate={someChecked}
            onChange={(c) => setItems([c, c, c])}
            label="Selecionar todas as permissões"
            description="Alterna entre marcado, indeterminado e desmarcado."
          />
          <div className="pl-6 flex flex-col gap-2.5 border-l border-[var(--ui-border)]">
            {['Leitura de relatórios', 'Edição de faturas', 'Gerenciamento de usuários'].map(
              (lbl, idx) => (
                <Checkbox
                  key={lbl}
                  checked={items[idx]}
                  onChange={(c) =>
                    setItems((prev) => prev.map((v, i) => (i === idx ? c : v)))
                  }
                  label={lbl}
                />
              )
            )}
          </div>
          <div className="pt-3 border-t border-[var(--ui-border)] flex flex-wrap gap-6">
            <Checkbox checked={false} onChange={() => {}} disabled label="Desabilitado vazio" />
            <Checkbox checked={true} onChange={() => {}} disabled label="Desabilitado marcado" />
          </div>
        </div>
      </DocSection>

      <DocSection
        title="Todas as Cores Disponíveis"
        description="Cores semânticas ou código hexadecimal direto."
        code={`<Checkbox checked color="primary" label="Primary" />
<Checkbox checked color="success" label="Success" />
<Checkbox checked color="#7c3aed" label="Hex Customizado" />`}
      >
        <div className="flex flex-wrap gap-5">
          {(['primary', 'success', 'warning', 'danger', 'info', 'neutral', '#7c3aed'] as const).map(
            (c) => (
              <Checkbox key={c} checked onChange={() => {}} color={c} label={c} />
            )
          )}
        </div>
      </DocSection>
    </>
  );
}

export const SWITCH_PROPS: PropRow[] = [
  { name: 'checked / onChange', type: 'boolean / (checked: boolean) => void', description: 'Estado atual do interruptor.' },
  { name: 'size', type: "'sm' | 'md'", defaultValue: "'md'", description: 'Dimensão do trilho e indicador.' },
  { name: 'color', type: 'ComponentColor', defaultValue: "'primary'", description: 'Cor quando ativado.' },
  { name: 'label / description', type: 'string', description: 'Rótulo e explicação complementar.' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Desabilita interação.' },
];

export function SwitchDocPage() {
  const [s1, setS1] = useState(true);
  const [s2, setS2] = useState(false);

  return (
    <>
      <DocSection
        title="Tamanhos, Descrições e Estados"
        description="Implementa role='switch' e aria-checked."
        code={`<Switch checked={val} onChange={setVal} label="Notificações" description="Alertas por e-mail." />
<Switch size="sm" checked={val} onChange={setVal} label="Compacto" />
<Switch disabled checked label="Bloqueado" />`}
      >
        <div className="flex flex-col gap-5 max-w-md">
          <Switch
            checked={s1}
            onChange={setS1}
            label="Sincronização Automática"
            description="Atualiza os dados financeiros a cada 15 minutos."
          />
          <Switch
            size="sm"
            checked={s2}
            onChange={setS2}
            label="Modo Compacto (size='sm')"
          />
          <div className="flex flex-wrap gap-6 pt-2 border-t border-[var(--ui-border)]">
            <Switch checked={false} onChange={() => {}} disabled label="Off Desabilitado" />
            <Switch checked={true} onChange={() => {}} disabled label="On Desabilitado" />
          </div>
        </div>
      </DocSection>

      <DocSection
        title="Variações de Cor"
        description="Personalize a cor ativa por instância."
        code={`<Switch checked color="success" label="Success" onChange={() => {}} />`}
      >
        <div className="flex flex-wrap gap-6">
          {(['primary', 'success', 'warning', 'danger', 'info', 'neutral', '#db2777'] as const).map(
            (c) => (
              <Switch key={c} checked onChange={() => {}} color={c} label={c} />
            )
          )}
        </div>
      </DocSection>
    </>
  );
}

export const RADIO_SEGMENTED_PROPS: PropRow[] = [
  { name: 'RadioGroup.orientation', type: "'vertical' | 'horizontal'", defaultValue: "'vertical'", description: 'Disposição das opções.' },
  { name: 'RadioGroup.options', type: 'RadioOption[]', description: 'Opções com value, label, description e disabled.' },
  { name: 'SegmentedControl.options', type: 'SegmentedOption[]', description: 'Botões segmentados com label e ícone opcional.' },
  { name: 'SegmentedControl.size', type: "'sm' | 'md'", defaultValue: "'md'", description: 'Espaçamento do controle segmentado.' },
];

export function RadioSegmentedDocPage() {
  const [radioV, setRadioV] = useState('pro');
  const [radioH, setRadioH] = useState('br');
  const [seg, setSeg] = useState('week');

  return (
    <>
      <DocSection
        title="RadioGroup — Vertical e Horizontal"
        description="Suporta descrições por opção e itens desabilitados."
        code={`<RadioGroup
  label="Ambiente"
  orientation="vertical"
  value={val}
  onChange={setVal}
  options={[...]}
/>`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <RadioGroup
            label="Orientação Vertical"
            orientation="vertical"
            value={radioV}
            onChange={setRadioV}
            options={[
              { value: 'free', label: 'Básico', description: 'Ideal para protótipos.' },
              { value: 'pro', label: 'Profissional', description: 'Inclui suporte prioritário.' },
              { value: 'legacy', label: 'Legado (Desabilitado)', disabled: true },
            ]}
          />
          <RadioGroup
            label="Orientação Horizontal"
            orientation="horizontal"
            value={radioH}
            onChange={setRadioH}
            options={[
              { value: 'br', label: 'Brasil (BRL)' },
              { value: 'us', label: 'EUA (USD)' },
              { value: 'eu', label: 'Europa (EUR)' },
            ]}
          />
        </div>
      </DocSection>

      <DocSection
        title="SegmentedControl — Tamanhos sm e md"
        description="Alternador acessível com role='tablist' e aria-selected."
        code={`<SegmentedControl value={seg} onChange={setSeg} options={[{ value: 'day', label: 'Dia' }, ...]} />`}
      >
        <div className="flex flex-col items-start gap-4">
          <SegmentedControl
            size="sm"
            value={seg}
            onChange={setSeg}
            options={[
              { value: 'day', label: 'Diário' },
              { value: 'week', label: 'Semanal' },
              { value: 'month', label: 'Mensal' },
            ]}
          />
          <SegmentedControl
            size="md"
            value={seg}
            onChange={setSeg}
            options={[
              { value: 'day', label: 'Diário' },
              { value: 'week', label: 'Semanal' },
              { value: 'month', label: 'Mensal' },
            ]}
          />
        </div>
      </DocSection>
    </>
  );
}
