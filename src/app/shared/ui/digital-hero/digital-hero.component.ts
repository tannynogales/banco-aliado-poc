import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-digital-hero',
  templateUrl: './digital-hero.component.html',
  styleUrl: './digital-hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DigitalHeroComponent {}
