import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { HeroSize } from '../../../features/onboarding/onboarding.models';

@Component({
  selector: 'app-hero-icon',
  templateUrl: './hero-icon.component.html',
  styleUrl: './hero-icon.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroIconComponent {
  readonly asset = input.required<string>();
  readonly alt = input.required<string>();
  readonly size = input<HeroSize>('lg');
}
