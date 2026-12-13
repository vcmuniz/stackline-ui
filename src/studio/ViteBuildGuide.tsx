import React from 'react';
import { FolderTree, Package, Terminal, Wrench } from 'lucide-react';
import { Alert, Card, CardContent, CardDescription, CardHeader, CardTitle } from '../lib';
import { CodeBlock } from './CodeBlock';

const VITE_LIB_CODE = `// vite.lib.config.ts
import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    lib: {
      entry: path.resolve(__dirname, 'src/lib/index.ts'),
      name: 'VerticeUI',
      formats: ['es', 'cjs'],
      fileName: (format) => \`vertice-ui.\${format === 'es' ? 'mjs' : 'cjs'}\`,
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime', 'lucide-react'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
        },
      },
    },
    outDir: 'dist-lib',
    emptyOutDir: true,
  },
});`;

const PACKAGE_EXPORTS_CODE = `{
  "name": "@sua-org/vertice-ui",
  "version": "1.0.0",
  "type": "module",
  "main": "./dist-lib/vertice-ui.cjs",
  "module": "./dist-lib/vertice-ui.mjs",
  "types": "./dist-lib/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist-lib/index.d.ts",
      "import": "./dist-lib/vertice-ui.mjs",
      "require": "./dist-lib/vertice-ui.cjs"
    },
    "./tokens.css": "./src/lib/styles/tokens.css"
  },
  "scripts": {
    "build:lib": "vite build --config vite.lib.config.ts && tsc -p tsconfig.lib.json --emitDeclarationOnly"
  },
  "peerDependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  }
}`;

const CONSUME_CODE = `// No seu novo projeto Vite (src/main.tsx ou App.tsx)
import '@sua-org/vertice-ui/tokens.css';
import { ThemeProvider, ToastProvider, Button, DataTable, Card } from '@sua-org/vertice-ui';

export function App() {
  return (
    <ThemeProvider defaultTheme={{ mode: 'dark', primaryColor: '#1d4ed8', radiusBase: 8 }}>
      <ToastProvider>
        <Card padding="lg">
          <Button variant="solid">Pronto para produção</Button>
        </Card>
      </ToastProvider>
    </ThemeProvider>
  );
}`;

export function ViteBuildGuide() {
  return (
    <div className="flex flex-col gap-6 max-w-5xl">
      <div>
        <h2 className="text-2xl font-semibold text-[var(--ui-text)] tracking-tight">
          Compilação como Biblioteca Vite &amp; Estrutura do Código
        </h2>
        <p className="text-sm text-[var(--ui-text-muted)] mt-1">
          Este projeto já inclui a configuração completa em <code className="font-mono text-xs">vite.lib.config.ts</code> e <code className="font-mono text-xs">tsconfig.lib.json</code> para empacotar <code className="font-mono text-xs">src/lib/</code> em ESM, CommonJS e declarações TypeScript.
        </p>
      </div>

      <Alert
        type="success"
        title="Pronto para compilar via CLI"
        description="Execute npm run build:lib no terminal para gerar o pacote distribuível em dist-lib/ sem interferir no aplicativo de demonstração."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card padding="md">
          <div className="flex items-center gap-2.5 mb-2 text-[var(--ui-primary)]">
            <FolderTree className="h-4 w-4" aria-hidden="true" />
            <h3 className="text-sm font-semibold text-[var(--ui-text)]">Arquitetura Modular</h3>
          </div>
          <p className="text-xs text-[var(--ui-text-muted)] leading-relaxed">
            Todos os componentes vivem isolados em <code className="font-mono">src/lib/components/</code> com zero dependência dos templates ou do estúdio.
          </p>
        </Card>

        <Card padding="md">
          <div className="flex items-center gap-2.5 mb-2 text-[var(--ui-primary)]">
            <Wrench className="h-4 w-4" aria-hidden="true" />
            <h3 className="text-sm font-semibold text-[var(--ui-text)]">Customização Direta</h3>
          </div>
          <p className="text-xs text-[var(--ui-text-muted)] leading-relaxed">
            Altere o arquivo <code className="font-mono">tokens.css</code> ou estenda qualquer componente via prop <code className="font-mono">className</code> com Tailwind CSS.
          </p>
        </Card>

        <Card padding="md">
          <div className="flex items-center gap-2.5 mb-2 text-[var(--ui-primary)]">
            <Package className="h-4 w-4" aria-hidden="true" />
            <h3 className="text-sm font-semibold text-[var(--ui-text)]">Tree-Shaking &amp; Tipos</h3>
          </div>
          <p className="text-xs text-[var(--ui-text-muted)] leading-relaxed">
            Saída ESM + CJS externalizando React e Lucide, com geração automática de arquivos <code className="font-mono">.d.ts</code> para IntelliSense.
          </p>
        </Card>
      </div>

      <Card padding="lg">
        <CardHeader>
          <div>
            <CardTitle>Estrutura de Pastas da Biblioteca</CardTitle>
            <CardDescription>Organização pensada para manutenção simples e extração imediata.</CardDescription>
          </div>
          <Terminal className="h-4 w-4 text-[var(--ui-text-muted)]" aria-hidden="true" />
        </CardHeader>
        <CardContent>
          <pre className="p-4 rounded-[var(--ui-radius-md)] bg-[var(--ui-bg)] border border-[var(--ui-border)] text-xs font-mono text-[var(--ui-text-secondary)] overflow-x-auto leading-relaxed">
{`src/
├── lib/
│   ├── index.ts                 # Ponto de entrada público da biblioteca
│   ├── styles/tokens.css        # Variáveis CSS (Claro & Escuro)
│   ├── theme/ThemeProvider.tsx  # Contexto de tema, presets e exportação CSS
│   ├── utils/cn.ts              # Utilitário de merge de classes Tailwind
│   └── components/              # Componentes acessíveis (Button, DataTable, Modal, Select...)
└── templates/                   # Templates prontos (Dashboards, Landing Pages e Auth)`}
          </pre>
        </CardContent>
      </Card>

      <CodeBlock title="vite.lib.config.ts — Configuração de Biblioteca no Vite" code={VITE_LIB_CODE} />
      <CodeBlock title="package.json — Script e Exports Recomendados para Publicação NPM" code={PACKAGE_EXPORTS_CODE} />
      <CodeBlock title="Exemplo de Uso em Projetos Externos" code={CONSUME_CODE} />
    </div>
  );
}
