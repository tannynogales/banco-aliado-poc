import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { CardRadioComponent } from '../../shared/ui/card-radio/card-radio.component';
import { DigitalHeroComponent } from '../../shared/ui/digital-hero/digital-hero.component';
import { FormFieldComponent } from '../../shared/ui/form-field/form-field.component';
import { HeroIconComponent } from '../../shared/ui/hero-icon/hero-icon.component';
import { LoadingStateComponent } from '../../shared/ui/loading-state/loading-state.component';
import { MobileShellComponent } from '../../shared/ui/mobile-shell/mobile-shell.component';
import { PrimaryButtonComponent } from '../../shared/ui/primary-button/primary-button.component';
import { TextBlockComponent } from '../../shared/ui/text-block/text-block.component';
import { FLOW_SCREENS } from './onboarding.data';
import { FlowAction, FlowScreen, RadioOption } from './onboarding.models';

function createControls(): Record<string, FormControl<string>> {
  const controls: Record<string, FormControl<string>> = {};

  for (const screen of FLOW_SCREENS) {
    for (const field of screen.fields ?? []) {
      if (!controls[field.controlName]) {
        controls[field.controlName] = new FormControl(field.value ?? '', {
          nonNullable: true,
        });
      }
    }
  }

  return controls;
}

@Component({
  selector: 'app-onboarding-flow',
  imports: [
    ReactiveFormsModule,
    MobileShellComponent,
    PrimaryButtonComponent,
    FormFieldComponent,
    CardRadioComponent,
    DigitalHeroComponent,
    HeroIconComponent,
    LoadingStateComponent,
    TextBlockComponent,
  ],
  templateUrl: './onboarding-flow.page.html',
  styleUrl: './onboarding-flow.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OnboardingFlowPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  readonly form = new FormGroup(createControls());
  readonly selectedCards = signal<Record<string, string>>({});
  readonly selectedRadios = signal<Record<string, string>>({});

  private readonly slug = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('slug') ?? 'welcome')),
    { initialValue: 'welcome' },
  );

  readonly screen = computed<FlowScreen>(() => {
    return FLOW_SCREENS.find((screen) => screen.slug === this.slug()) ?? FLOW_SCREENS[0];
  });

  constructor() {
    effect(() => {
      const screen = this.screen();
      this.title.setTitle(screen.title);
      this.meta.updateTag({ name: 'description', content: screen.metaDescription });
      this.meta.updateTag({ name: 'robots', content: 'noindex,nofollow' });
    });
  }

  cardSelected(value: string): boolean {
    return this.selectedCards()[this.screen().slug] === value;
  }

  radioSelected(option: RadioOption): boolean {
    return this.selectedRadios()[this.screen().slug] === option.value;
  }

  pickCard(value: string): void {
    const slug = this.screen().slug;
    this.selectedCards.update((selected) => ({ ...selected, [slug]: value }));
  }

  pickRadio(value: string): void {
    const slug = this.screen().slug;
    this.selectedRadios.update((selected) => ({ ...selected, [slug]: value }));
  }

  go(action?: FlowAction): void {
    const target = action?.to ?? this.screen().nextSlug;

    if (target) {
      void this.router.navigate(['/flow', target]);
    }
  }

  isInlineRadio(screen: FlowScreen): boolean {
    return screen.slug === 'fatca';
  }

  instructionWidth(screen: FlowScreen): number {
    return screen.slug === 'selfie' ? 265 : 287;
  }
}
