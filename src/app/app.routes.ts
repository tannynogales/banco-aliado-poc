import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'flow/welcome',
  },
  {
    path: 'flow/:slug',
    loadComponent: () =>
      import('./features/onboarding/onboarding-flow.page').then(
        (m) => m.OnboardingFlowPage,
      ),
  },
  {
    path: '**',
    redirectTo: 'flow/welcome',
  },
];
