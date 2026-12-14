# Stackline UI

Biblioteca de componentes React reutilizáveis.

## Desenvolvimento

```bash
npm install
npm run build:lib
```

## Instalação por tag do GitHub

```bash
npm install stackline-ui
```

## Uso

```tsx
import { Button, ThemeProvider } from 'stackline-ui';
import 'stackline-ui/tokens.css';

export function App() {
  return (
    <ThemeProvider>
      <Button>Continuar</Button>
    </ThemeProvider>
  );
}
```

O pacote exige `react` e `react-dom` 18 ou superior no projeto consumidor.
