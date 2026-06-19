import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-stepper-mobile',
  templateUrl: './stepper-mobile.component.html',
  styleUrl: './stepper-mobile.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepperMobileComponent {
  readonly step = input('1/5');
  readonly label = input('Verificación de identidad');
}
