import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-card-radio',
  templateUrl: './card-radio.component.html',
  styleUrl: './card-radio.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardRadioComponent {
  readonly label = input.required<string>();
  readonly value = input.required<string>();
  readonly selected = input(false);
  readonly picked = output<string>();
}
