import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-text-block',
  templateUrl: './text-block.component.html',
  styleUrl: './text-block.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextBlockComponent {
  readonly heading = input.required<string>();
  readonly description = input('');
  readonly align = input<'left' | 'center'>('left');
  readonly tone = input<'light' | 'dark'>('light');
  readonly gap = input(16);
  readonly variant = input<'default' | 'hero'>('default');
}
