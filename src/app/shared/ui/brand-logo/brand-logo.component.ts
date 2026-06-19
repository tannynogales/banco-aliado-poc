import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-brand-logo',
  templateUrl: './brand-logo.component.html',
  styleUrl: './brand-logo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BrandLogoComponent {
  readonly tone = input<'light' | 'dark'>('light');
  readonly source = computed(() =>
    this.tone() === 'dark'
      ? '/assets/logo-banco-aliado-white.png'
      : '/assets/logo-banco-aliado-light.png',
  );
}
