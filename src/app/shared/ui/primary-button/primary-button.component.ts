import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-primary-button',
  templateUrl: './primary-button.component.html',
  styleUrl: './primary-button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrimaryButtonComponent {
  readonly label = input.required<string>();
  readonly variant = input<'primary' | 'light' | 'inverse-outline'>('primary');
  readonly disabled = input(false);
  readonly pressed = output<void>();
}
