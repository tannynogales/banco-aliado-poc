import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { BrandLogoComponent } from '../brand-logo/brand-logo.component';
import { StepperMobileComponent } from '../stepper-mobile/stepper-mobile.component';
import { ShellHeader, ShellTheme } from '../../../features/onboarding/onboarding.models';

@Component({
  selector: 'app-mobile-shell',
  imports: [BrandLogoComponent, StepperMobileComponent],
  templateUrl: './mobile-shell.component.html',
  styleUrl: './mobile-shell.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MobileShellComponent {
  readonly theme = input<ShellTheme>('light');
  readonly header = input<ShellHeader>('brand-light');
  readonly minHeight = input(812);
  readonly step = input('1/5');
  readonly stepLabel = input('Verificación de identidad');

  readonly headerTone = computed(() => (this.header() === 'brand-dark' ? 'dark' : 'light'));
  readonly effectiveMinHeight = computed(() => Math.max(0, this.minHeight() - 104));
}
