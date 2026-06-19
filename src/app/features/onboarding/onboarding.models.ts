export type ShellTheme = 'light' | 'dark';
export type ShellHeader = 'stepper' | 'brand-light' | 'brand-dark';
export type FieldKind = 'text' | 'select' | 'phone' | 'textarea';
export type HeroSize = 'md' | 'lg';
export type IconName = 'eye' | 'sun' | 'bullet';

export interface FlowField {
  controlName: string;
  label: string;
  kind: FieldKind;
  placeholder?: string;
  value?: string;
  options?: readonly string[];
  readonly?: boolean;
}

export interface RadioOption {
  label: string;
  value: string;
}

export interface FlowAction {
  label: string;
  to?: string;
  variant?: 'primary' | 'light' | 'inverse-outline';
}

export interface FlowInstruction {
  icon: IconName;
  text: string;
}

export interface FlowDetail {
  label: string;
  value: string;
}

export interface FlowScreen {
  slug: string;
  title: string;
  metaDescription: string;
  theme: ShellTheme;
  header: ShellHeader;
  minHeight: number;
  contentHeight: number;
  actionsHeight?: number;
  step?: string;
  stepLabel?: string;
  heading?: string;
  description?: string;
  align?: 'left' | 'center';
  contentTop?: number;
  contentGap?: number;
  textGap?: number;
  fieldGap?: number;
  actionPaddingTop?: number;
  actionWidth?: 'default' | 'compact';
  visual?: 'digital-phone';
  hero?: {
    asset: string;
    alt: string;
    size: HeroSize;
  };
  radioGroup?: {
    legend: string;
    options: readonly RadioOption[];
  };
  fields?: readonly FlowField[];
  cards?: readonly RadioOption[];
  instructions?: readonly FlowInstruction[];
  details?: readonly FlowDetail[];
  loading?: {
    title: string;
    description: string;
  };
  actions?: readonly FlowAction[];
  nextSlug?: string;
}
