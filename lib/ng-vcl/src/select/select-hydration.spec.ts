import { Component, signal, ViewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { VCLIconModule } from '../icon';
import { VCLSelectListModule } from '../select-list';
import { VCLSelectComponent } from './select.component';

const countries = [
  { code: 'DE', name: 'Germany' },
  { code: 'NG', name: 'Nigeria' },
];

@Component({
  imports: [
    VCLIconModule,
    ReactiveFormsModule,
    VCLSelectComponent,
    VCLSelectListModule,
  ],
  template: `
    <form [formGroup]="form">
      <vcl-select [search]="true">
        <vcl-select-list formControlName="country" [selectionMode]="mode">
          @for (option of options(); track option.code) {
            <vcl-select-list-item [value]="option.code">{{
              option.name
            }}</vcl-select-list-item>
          }
        </vcl-select-list>
      </vcl-select>
    </form>
  `,
})
class Account {
  @ViewChild(VCLSelectComponent) select: VCLSelectComponent;
  mode: 'single' | 'multiple' = 'single';
  options = signal(countries);
  form = new FormGroup({ country: new FormControl<string | string[]>('DE') });
}

@Component({
  imports: [
    ReactiveFormsModule,
    VCLIconModule,
    VCLSelectComponent,
    VCLSelectListModule,
  ],
  template: `
    <form [formGroup]="form">
      <vcl-select>
        <vcl-select-list formControlName="customerType">
          @if (loaded()) {
            <vcl-select-list-item [value]="1" label="Business" />
          }
        </vcl-select-list>
      </vcl-select>
      <select formControlName="nativeType">
        @if (loaded()) {
          <option [ngValue]="1">Business</option>
        }
      </select>
    </form>
  `,
})
class CustomerType {
  loaded = signal(false);
  form = new FormGroup({
    customerType: new FormControl<number | string>(1),
    nativeType: new FormControl<number | string>(1),
  });
}

describe('customer type hydration', () => {
  it('matches the native select when options arrive after initialization', async () => {
    TestBed.configureTestingModule({ teardown: { destroyAfterEach: true } });
    const fixture = TestBed.createComponent(CustomerType);
    fixture.detectChanges();
    const host = fixture.componentInstance;
    const input: HTMLInputElement =
      fixture.nativeElement.querySelector('input');
    const native: HTMLSelectElement =
      fixture.nativeElement.querySelector('select');
    await fixture.whenStable();
    expect(input.value).toBe('');
    host.loaded.set(true);
    await fixture.whenStable();
    expect(host.form.value.customerType).toBe(1);
    expect(native.selectedOptions[0].text).toBe('Business');
    expect(input.value).toBe(native.selectedOptions[0].text);
    host.form.reset({ customerType: '1', nativeType: '1' });
    await fixture.whenStable();
    expect(input.value).toBe('');
    expect(native.selectedIndex).toBe(-1);
    host.form.reset({ customerType: 1, nativeType: 1 });
    await fixture.whenStable();
    expect(input.value).toBe('Business');
  });
});

describe('reactive select hydration', () => {
  let fixture: ComponentFixture<Account>;
  let account: Account;
  let input: HTMLInputElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ teardown: { destroyAfterEach: true } });
    fixture = TestBed.createComponent(Account);
    account = fixture.componentInstance;
  });

  async function start() {
    fixture.detectChanges();
    await fixture.whenStable();
    input = fixture.nativeElement.querySelector('input');
    spyOn(account.select.selectList.valueChange, 'emit').and.callThrough();
    spyOn(account.select.selectList, 'onChange').and.callThrough();
    spyOn(account.select.selectList, 'onTouched').and.callThrough();
  }

  async function check(value: string | string[] | null, label: string) {
    await fixture.whenStable();
    const list = account.select.selectList;
    expect(account.form.controls.country.value).toEqual(value);
    expect(list.value).toEqual(value);
    expect(account.select.inputValue).withContext('resolved label').toBe(label);
    expect(input.value).withContext('rendered label').toBe(label);
    expect(list.valueChange.emit).not.toHaveBeenCalled();
    expect(list.onChange).not.toHaveBeenCalled();
    expect(list.onTouched).not.toHaveBeenCalled();
    expect(account.form.pristine).toBeTrue();
    expect(account.form.untouched).toBeTrue();
  }

  it('renders initial, setValue, patchValue and reset values with existing options', async () => {
    await start();
    await check('DE', 'Germany');
    account.form.controls.country.setValue('NG');
    await check('NG', 'Nigeria');
    account.form.patchValue({ country: 'DE' });
    await check('DE', 'Germany');
    account.form.reset({ country: 'NG' }, { emitEvent: false });
    await check('NG', 'Nigeria');
    account.form.reset();
    await check(null, '');
  });

  it('resolves a reset before asynchronous options arrive', async () => {
    account.options.set([]);
    await start();
    account.form.reset({ country: 'NG' });
    await check('NG', '');
    account.options.set(countries);
    await check('NG', 'Nigeria');
  });

  it('clears a removed option and resolves its replacement', async () => {
    await start();
    account.options.set([countries[1]]);
    await check('DE', '');
    account.options.set([{ code: 'DE', name: 'Deutschland' }]);
    await check('DE', 'Deutschland');
  });

  it('updates a projected label when the option is reused by key', async () => {
    await start();
    account.options.set([{ code: 'DE', name: 'Deutschland' }, countries[1]]);
    await check('DE', 'Deutschland');
  });

  it('renders writes while disabled and restores the enabled field', async () => {
    await start();
    const control = account.form.controls.country;
    control.disable();
    await fixture.whenStable();
    expect(input.disabled).toBeTrue();
    control.setValue('NG');
    await check('NG', 'Nigeria');
    expect(input.disabled).toBeTrue();
    control.enable();
    await check('NG', 'Nigeria');
    expect(input.disabled).toBeFalse();
  });

  it('resolves multiple selections in option order', async () => {
    account.mode = 'multiple';
    account.options.set([]);
    await start();
    account.form.reset({ country: ['NG', 'DE'] });
    await check(['NG', 'DE'], '');
    account.options.set(countries);
    await check(['NG', 'DE'], 'Germany, Nigeria');
  });
});
