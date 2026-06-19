import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  forwardRef,
  computed,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export type SelectFieldOptionValue = number | string;

export interface SelectFieldOption {
  label: string;
  value: SelectFieldOptionValue;
  disabled?: boolean;
}

const SEARCH_OPTION_COUNT_THRESHOLD = 8;
let nextSelectFieldId = 0;

function isOptionValue(value: unknown): value is SelectFieldOptionValue {
  return typeof value === 'number' || typeof value === 'string';
}

function normalizeSearchValue(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function readInputValue(event: Event): string {
  return (event.target as HTMLInputElement | null)?.value ?? '';
}

@Component({
  selector: 'app-select-field',
  templateUrl: './select-field.component.html',
  styleUrl: './select-field.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectFieldComponent),
      multi: true,
    },
  ],
  host: {
    '(focusout)': 'handleFocusOut($event)',
    '(keydown.escape)': 'closePanelAndFocusTrigger()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectFieldComponent implements ControlValueAccessor {
  readonly ariaDescribedBy = input<string | null>(null);
  readonly ariaLabel = input<string | null>(null);
  readonly emptyLabel = input('No hay opciones disponibles.');
  readonly id = input.required<string>();
  readonly invalid = input(false);
  readonly options = input<readonly SelectFieldOption[]>([]);
  readonly placeholder = input('Selecciona una opción');
  readonly searchable = input(false);
  readonly searchPlaceholder = input('Buscar');
  readonly valueChange = output<SelectFieldOptionValue | null>();

  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly panelElement = viewChild<ElementRef<HTMLElement>>('panelElement');
  private readonly searchInput = viewChild<ElementRef<HTMLInputElement>>('searchInput');
  private readonly triggerButton = viewChild<ElementRef<HTMLButtonElement>>('triggerButton');
  private readonly componentId = nextSelectFieldId++;

  protected readonly isDisabled = signal(false);
  protected readonly isOpen = signal(false);
  protected readonly searchQuery = signal('');
  protected readonly value = signal<SelectFieldOptionValue | null>(null);
  protected readonly panelId = computed(() => `${this.id()}-panel-${this.componentId}`);
  protected readonly selectedOption = computed(() => {
    const value = this.value();

    return this.options().find((option) => option.value === value) ?? null;
  });
  protected readonly selectedLabel = computed(
    () => this.selectedOption()?.label ?? this.placeholder(),
  );
  protected readonly isShowingPlaceholder = computed(() => !this.selectedOption());
  protected readonly shouldShowSearch = computed(
    () => this.searchable() && this.options().length >= SEARCH_OPTION_COUNT_THRESHOLD,
  );
  protected readonly filteredOptions = computed(() => {
    const options = this.options();
    const query = normalizeSearchValue(this.searchQuery());

    if (!query) {
      return options;
    }

    return options.filter((option) => normalizeSearchValue(option.label).includes(query));
  });

  private onChange: (value: SelectFieldOptionValue | null) => void = () => undefined;
  private onTouched: () => void = () => undefined;

  writeValue(value: unknown): void {
    this.value.set(isOptionValue(value) ? value : null);
  }

  registerOnChange(onChange: (value: SelectFieldOptionValue | null) => void): void {
    this.onChange = onChange;
  }

  registerOnTouched(onTouched: () => void): void {
    this.onTouched = onTouched;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled.set(isDisabled);

    if (isDisabled) {
      this.closePanel();
    }
  }

  protected handleSearchInput(event: Event): void {
    this.searchQuery.set(readInputValue(event));
  }

  protected togglePanel(): void {
    if (this.isDisabled()) {
      return;
    }

    if (this.isOpen()) {
      this.closePanel();
      return;
    }

    this.openPanel();
  }

  protected handleTriggerKeydown(event: KeyboardEvent): void {
    if (this.isDisabled()) {
      return;
    }

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      this.openPanel(() => this.focusOption(event.key === 'ArrowDown' ? 1 : -1));
      return;
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.togglePanel();
    }
  }

  protected handlePanelKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.closePanelAndFocusTrigger();
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.focusOption(1);
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.focusOption(-1);
      return;
    }

    if (event.key === 'Home') {
      event.preventDefault();
      this.focusFirstOption();
      return;
    }

    if (event.key === 'End') {
      event.preventDefault();
      this.focusLastOption();
    }
  }

  protected selectOption(option: SelectFieldOption): void {
    if (this.isDisabled() || option.disabled) {
      return;
    }

    this.value.set(option.value);
    this.onChange(option.value);
    this.valueChange.emit(option.value);
    this.closePanelAndFocusTrigger();
  }

  protected isOptionSelected(option: SelectFieldOption): boolean {
    return option.value === this.value();
  }

  protected closePanelAndFocusTrigger(): void {
    this.closePanel();
    this.triggerButton()?.nativeElement.focus();
  }

  protected handleFocusOut(event: FocusEvent): void {
    const nextTarget = event.relatedTarget;

    if (nextTarget instanceof Node && this.elementRef.nativeElement.contains(nextTarget)) {
      return;
    }

    this.closePanel();
  }

  private openPanel(afterOpen?: () => void): void {
    this.searchQuery.set('');
    this.isOpen.set(true);

    queueMicrotask(() => {
      if (!this.isOpen()) {
        return;
      }

      if (afterOpen) {
        afterOpen();
        return;
      }

      if (this.shouldShowSearch()) {
        this.searchInput()?.nativeElement.focus();
        return;
      }

      this.focusSelectedOption();
    });
  }

  private closePanel(): void {
    if (!this.isOpen()) {
      return;
    }

    this.isOpen.set(false);
    this.searchQuery.set('');
    this.onTouched();
  }

  private focusSelectedOption(): void {
    const selectedOption = this.getOptionButtons().find(
      (button) => button.dataset['selectFieldValue'] === String(this.value()),
    );

    if (selectedOption) {
      selectedOption.focus();
      return;
    }

    this.focusFirstOption();
  }

  private focusFirstOption(): void {
    this.getOptionButtons()[0]?.focus();
  }

  private focusLastOption(): void {
    const optionButtons = this.getOptionButtons();

    optionButtons[optionButtons.length - 1]?.focus();
  }

  private focusOption(direction: 1 | -1): void {
    const optionButtons = this.getOptionButtons();

    if (optionButtons.length === 0) {
      return;
    }

    const activeElement = this.elementRef.nativeElement.ownerDocument.activeElement;
    const activeIndex = optionButtons.findIndex((button) => button === activeElement);
    const nextIndex =
      activeIndex === -1
        ? direction === 1
          ? 0
          : optionButtons.length - 1
        : (activeIndex + direction + optionButtons.length) % optionButtons.length;

    optionButtons[nextIndex]?.focus();
  }

  private getOptionButtons(): HTMLButtonElement[] {
    const root = this.panelElement()?.nativeElement ?? this.elementRef.nativeElement;

    return Array.from(
      root.querySelectorAll<HTMLButtonElement>(
        '[data-select-field-value]:not(:disabled)',
      ),
    );
  }
}
