import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { SelectFieldComponent, SelectFieldOption } from './select-field.component';

@Component({
  imports: [ReactiveFormsModule, SelectFieldComponent],
  template: `
    <form [formGroup]="form">
      <app-select-field
        id="education"
        formControlName="education"
        placeholder="Selecciona una opción"
        [options]="options"
        (valueChange)="lastValueChange = $event"
      />
    </form>
  `,
})
class SelectFieldTestHostComponent {
  readonly form = new FormGroup({
    education: new FormControl('', { nonNullable: true }),
  });
  readonly options: readonly SelectFieldOption[] = [
    { label: 'Universitario', value: 'Universitario' },
    { label: 'Técnico', value: 'Técnico' },
    { label: 'Secundaria', value: 'Secundaria' },
  ];
  lastValueChange: string | number | null = null;
}

describe('SelectFieldComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectFieldTestHostComponent],
    }).compileComponents();
  });

  it('updates the reactive form value when an option is selected', () => {
    const fixture = TestBed.createComponent(SelectFieldTestHostComponent);
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector(
      '.select-field__trigger',
    ) as HTMLButtonElement;

    expect(trigger.textContent).toContain('Selecciona una opción');

    trigger.click();
    fixture.detectChanges();

    const options = Array.from(
      fixture.nativeElement.querySelectorAll('.select-field__option'),
    ) as HTMLButtonElement[];
    const option = options.find((element) => element.textContent?.includes('Técnico'));

    option?.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.form.controls.education.value).toBe('Técnico');
    expect(fixture.componentInstance.lastValueChange).toBe('Técnico');
    expect(trigger.textContent).toContain('Técnico');
  });
});
