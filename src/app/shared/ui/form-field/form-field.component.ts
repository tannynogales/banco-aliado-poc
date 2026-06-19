import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';
import { FieldKind } from '../../../features/onboarding/onboarding.models';
import {
  SelectFieldComponent,
  SelectFieldOption,
} from '../select-field/select-field.component';

@Component({
  selector: 'app-form-field',
  imports: [ReactiveFormsModule, SelectFieldComponent],
  templateUrl: './form-field.component.html',
  styleUrl: './form-field.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormFieldComponent {
  readonly form = input.required<FormGroup>();
  readonly controlName = input.required<string>();
  readonly label = input.required<string>();
  readonly kind = input<FieldKind>('text');
  readonly placeholder = input('');
  readonly options = input<readonly string[]>([]);
  readonly readonly = input(false);

  readonly selectOptions = computed<readonly SelectFieldOption[]>(() =>
    this.options().map((option) => ({
      label: option,
      value: option,
    })),
  );
}
