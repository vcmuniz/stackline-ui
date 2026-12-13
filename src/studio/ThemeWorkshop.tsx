import React from 'react';
import { Moon, RotateCcw, Sun } from 'lucide-react';
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Progress,
  SegmentedControl,
  Switch,
  THEME_PRESETS,
  useTheme,
  useToast,
} from '../lib';
import { CodeBlock } from './CodeBlock';

export function ThemeWorkshop() {
  const {
    theme,
    setMode,
    setPreset,
    setPrimaryColor,
    setRadiusBase,
    resetTheme,
    exportCssTokens,
  } = useTheme();
  const { toast } = useToast();

  const cssOutput = exportCssTokens();

  const handleDownloadCss = () => {
    const blob = new Blob([cssOutput], { type: 'text/css;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tokens.css';
    a.click();
    URL.revokeObjectURL(url);
    toast({
      title: 'Arquivo tokens.css baixado',
      description: 'Importe-o no seu projeto Vite para aplicar o tema.',
      type: 'success',
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8 items-start">
      {/* Controles de personalização */}
      <Card padding="lg" className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-[var(--ui-text)]">
              Editor de Tema CSS
            </h2>
            <p className="text-xs text-[var(--ui-text-muted)] mt-0.5">
              Personalize variáveis globais em tempo real.
            </p>
          </div>
          <Button
            variant="ghost"
            color="neutral"
            size="sm"
            leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
            onClick={() => {
              resetTheme();
              toast({ title: 'Tema restaurado para o padrão' });
            }}
          >
            Resetar
          </Button>
        </div>

        {/* Modo Claro / Escuro */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium text-[var(--ui-text-secondary)]">
            Esquema de Cores
          </span>
          <SegmentedControl
            value={theme.mode}
            onChange={(m) => setMode(m as 'light' | 'dark')}
            options={[
              { value: 'light', label: 'Modo Claro', icon: <Sun className="h-3.5 w-3.5" /> },
              { value: 'dark', label: 'Modo Escuro', icon: <Moon className="h-3.5 w-3.5" /> },
            ]}
          />
        </div>

        {/* Presets de Cores */}
        <div className="flex flex-col gap-2.5">
          <span className="text-xs font-medium text-[var(--ui-text-secondary)]">
            Paletas Prontas
          </span>
          <div className="grid grid-cols-2 gap-2">
            {THEME_PRESETS.map((preset) => {
              const active = theme.presetId === preset.id;
              const swatch = theme.mode === 'dark' ? preset.primaryDark : preset.primaryLight;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setPreset(preset.id)}
                  className={`flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-[var(--ui-radius-md)] border text-left transition-all ${
                    active
                      ? 'border-[var(--ui-primary)] bg-[var(--ui-primary-soft)] text-[var(--ui-text)]'
                      : 'border-[var(--ui-border)] bg-[var(--ui-bg)] text-[var(--ui-text-secondary)] hover:border-[var(--ui-border-strong)]'
                  }`}
                >
                  <span
                    className="h-4 w-4 rounded-full shrink-0 border border-black/10"
                    style={{ backgroundColor: swatch }}
                    aria-hidden="true"
                  />
                  <span className="truncate">{preset.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cor Hexadecimal Customizada */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="custom-primary-picker"
            className="text-xs font-medium text-[var(--ui-text-secondary)]"
          >
            Cor Primária Personalizada
          </label>
          <div className="flex items-center gap-3">
            <input
              id="custom-primary-picker"
              type="color"
              value={theme.primaryColor}
              onChange={(e) => setPrimaryColor(e.target.value)}
              className="h-10 w-12 rounded-[var(--ui-radius-md)] border border-[var(--ui-border)] bg-transparent cursor-pointer shrink-0"
            />
            <Input
              value={theme.primaryColor}
              onChange={(e) => setPrimaryColor(e.target.value)}
              placeholder="#1d4ed8"
              size="md"
              className="font-mono"
            />
          </div>
        </div>

        {/* Escala de Arredondamento */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium text-[var(--ui-text-secondary)]">
            Raio das Bordas (--ui-radius-base)
          </span>
          <SegmentedControl
            value={String(theme.radiusBase)}
            onChange={(v) => setRadiusBase(Number(v))}
            options={[
              { value: '0', label: '0px' },
              { value: '4', label: '4px' },
              { value: '8', label: '8px' },
              { value: '12', label: '12px' },
            ]}
          />
        </div>

        <Button onClick={handleDownloadCss} fullWidth>
          Baixar tokens.css
        </Button>
      </Card>

      {/* Preview em tempo real + Código CSS gerado */}
      <div className="flex flex-col gap-6 min-w-0">
        <Card padding="lg">
          <CardHeader>
            <div>
              <CardTitle>Pré-visualização Instantânea do Tema</CardTitle>
              <CardDescription>
                Todos os componentes abaixo respondem automaticamente às variáveis CSS configuradas ao lado.
              </CardDescription>
            </div>
            <Badge color="primary">Ao vivo</Badge>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Nome do Projeto" defaultValue="Portal Corporativo V2" />
              <div className="flex flex-col justify-end gap-2">
                <Switch
                  checked={true}
                  onChange={() => {}}
                  label="Sincronizar Modo Escuro"
                  description="Herda a classe .dark no HTML"
                />
              </div>
            </div>

            <Progress label="Progresso da Migração de Tokens" value={84} showValue />

            <Alert
              type="info"
              title="Variáveis aplicadas em cascata"
              description="Botões, focos de teclado, bordas, fundos suaves e seleções acompanham a cor escolhida mantendo legibilidade."
            />

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button variant="solid">Botão Primário</Button>
              <Button variant="soft">Variante Soft</Button>
              <Button variant="outline">Contorno</Button>
              <Button variant="outline" color="neutral">
                Secundário
              </Button>
            </div>
          </CardContent>
        </Card>

        <CodeBlock title="src/lib/styles/tokens.css — CSS Gerado" code={cssOutput} />
      </div>
    </div>
  );
}
