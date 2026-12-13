// Tema & Tokens CSS
export {
  ThemeProvider,
  useTheme,
  THEME_PRESETS,
  type ThemeMode,
  type ThemePreset,
  type ThemeTokensConfig,
  type ThemeProviderProps,
} from './theme/ThemeProvider';

// Utilitários
export { cn, type ClassValue } from './utils/cn';

// Ações & Botões
export {
  Button,
  ButtonGroup,
  type ButtonProps,
  type ButtonGroupProps,
  type ButtonVariant,
  type ComponentColor,
  type ComponentSize,
} from './components/Button';

// Formulários & Entradas
export {
  Input,
  Textarea,
  type InputProps,
  type TextareaProps,
  type ValidationStatus,
} from './components/Input';

export {
  Select,
  type SelectProps,
  type SelectOption,
} from './components/Select';

export {
  Checkbox,
  Switch,
  RadioGroup,
  SegmentedControl,
  type CheckboxProps,
  type SwitchProps,
  type RadioGroupProps,
  type RadioOption,
  type SegmentedControlProps,
  type SegmentedOption,
} from './components/Controls';

// Superfícies & Dados
export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  StatCard,
  type CardProps,
  type StatCardProps,
} from './components/Card';

export {
  Badge,
  StatusIndicator,
  type BadgeProps,
  type StatusIndicatorProps,
} from './components/Badge';

export {
  Alert,
  type AlertProps,
  type AlertType,
} from './components/Alert';

export {
  DataTable,
  type DataTableProps,
  type TableColumn,
} from './components/Table';

// Sobreposições (Overlays)
export {
  Modal,
  Drawer,
  Tooltip,
  DropdownMenu,
  type ModalProps,
  type DrawerProps,
  type TooltipProps,
  type DropdownMenuProps,
  type DropdownItem,
} from './components/Overlay';

// Navegação
export {
  Tabs,
  Accordion,
  Breadcrumb,
  Pagination,
  type TabsProps,
  type TabItem,
  type AccordionProps,
  type AccordionItem,
  type BreadcrumbProps,
  type BreadcrumbItem,
  type PaginationProps,
} from './components/Navigation';

// Feedback & Estado
export {
  Progress,
  Skeleton,
  Avatar,
  AvatarGroup,
  EmptyState,
  ToastProvider,
  useToast,
  type ProgressProps,
  type AvatarProps,
  type EmptyStateProps,
  type ToastInput,
  type ToastType,
} from './components/Feedback';
