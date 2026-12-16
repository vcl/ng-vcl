import { ScrollDispatcher, ViewportRuler } from '@angular/cdk/scrolling';
import { firstValueFrom } from 'rxjs';
import { Component, ViewChildren, QueryList } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OverlayContainer } from '@angular/cdk/overlay';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { VCLIconModule } from '../icon';
import { VCLSelectListModule } from '../select-list';
import { VCLSelectComponent } from './select.component';

@Component({
  imports: [
    ReactiveFormsModule,
    VCLIconModule,
    VCLSelectComponent,
    VCLSelectListModule,
  ],
  template: `
    @for (control of controls; track control) {
      <vcl-select [search]="true">
        <vcl-select-list [formControl]="control">
          @for (name of countries; track name) {
            <vcl-select-list-item [value]="name">{{
              name
            }}</vcl-select-list-item>
          }
        </vcl-select-list>
      </vcl-select>
    }
  `,
})
class Addresses {
  controls = [new FormControl(''), new FormControl('')];
  countries = [
    'Germany',
    'Georgia',
    'Algeria',
    ...Array.from({ length: 200 }, (_, i) => 'Country ' + i),
  ];
  @ViewChildren(VCLSelectComponent) selects: QueryList<VCLSelectComponent>;
}

@Component({ template: '' })
class NextPage {}

describe('searchable country overlays', () => {
  let fixture: ComponentFixture<Addresses>;
  let container: HTMLElement;
  let origin: HTMLElement;
  let input: HTMLInputElement;
  let select: VCLSelectComponent;
  const pane = () => container.querySelector<HTMLElement>('.cdk-overlay-pane');
  const scroll = () => document.dispatchEvent(new Event('scroll'));

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [Addresses],
      teardown: { destroyAfterEach: true },
      providers: [
        provideRouter([
          { path: 'addresses', component: Addresses },
          { path: 'next', component: NextPage },
        ]),
      ],
    });
    fixture = TestBed.createComponent(Addresses);
    fixture.nativeElement.style.cssText =
      'position:absolute;left:10px;top:0;display:block;width:min(260px,90vw);margin-top:60px;height:200vh';
    fixture.detectChanges();
    container = TestBed.inject(OverlayContainer).getContainerElement();
    origin = fixture.nativeElement.querySelector('vcl-select');
    input = origin.querySelector('input');
    select = fixture.componentInstance.selects.first;
  });

  afterEach(() => window.scrollTo(0, 0));

  function open() {
    select.open();
    fixture.detectChanges();
  }

  function checkAnchor() {
    const field = origin.getBoundingClientRect();
    const panel = pane().getBoundingClientRect();
    expect(panel.top).toBeGreaterThanOrEqual(-1);
    expect(panel.bottom).toBeLessThanOrEqual(innerHeight + 1);
    expect(Math.abs(panel.left - field.left)).toBeLessThan(1);
    expect(
      Math.min(
        Math.abs(panel.bottom - field.top),
        Math.abs(panel.top - field.bottom)
      )
    ).toBeLessThan(1);
  }

  function filter(query: string, count: number) {
    input.value = query;
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(
      pane().querySelectorAll('vcl-select-list-item:not(.hide)').length
    ).toBe(count);
    checkAnchor();
  }

  it('bounds a long list below the field and scrolls it internally', () => {
    open();
    checkAnchor();
    expect(pane().getBoundingClientRect().top).toBeCloseTo(
      origin.getBoundingClientRect().bottom,
      0
    );
    const list = pane().querySelector('vcl-select-list');
    expect(list.scrollHeight).toBeGreaterThan(list.clientHeight);
    list.scrollTop = 100;
    expect(list.scrollTop).toBe(100);
    expect(pane().offsetHeight).toBeLessThanOrEqual(
      20 * parseFloat(getComputedStyle(document.documentElement).fontSize)
    );
  });

  it('opens above near the bottom, remeasures matches and grows on clear', () => {
    fixture.nativeElement.style.marginTop = innerHeight - 150 + 'px';
    open();
    checkAnchor();
    const full = pane().offsetHeight;
    expect(pane().getBoundingClientRect().bottom).toBeCloseTo(
      origin.getBoundingClientRect().top,
      0
    );
    filter('ge', 3);
    const several = pane().offsetHeight;
    expect(several).toBeLessThan(full);
    filter('germ', 1);
    expect(pane().offsetHeight).toBeLessThan(several);
    expect(pane().getBoundingClientRect().top).toBeCloseTo(
      origin.getBoundingClientRect().bottom,
      0
    );
    filter('xyz', 0);
    filter('', 203);
    expect(pane().offsetHeight).toBe(full);
  });

  it('switches sides when the field moves on viewport resize', async () => {
    open();
    fixture.nativeElement.style.marginTop = innerHeight - 90 + 'px';
    const resized = firstValueFrom(TestBed.inject(ViewportRuler).change());
    window.dispatchEvent(new Event('resize'));
    await resized;
    checkAnchor();
    expect(pane().getBoundingClientRect().bottom).toBeCloseTo(
      origin.getBoundingClientRect().top,
      0
    );
  });

  it('follows document scroll on every reopen and stops on close', async () => {
    for (let i = 1; i <= 3; i++) {
      open();
      const scrolled = firstValueFrom(
        TestBed.inject(ScrollDispatcher).scrolled()
      );
      window.scrollTo(0, 10 * i);
      scroll();
      await scrolled;
      checkAnchor();
      select.close();
      scroll();
      expect(container.querySelector('vcl-select-list')).toBeNull();
    }
  });

  it('keeps two instances independent and cancels pending renders on destruction', () => {
    open();
    const second = fixture.componentInstance.selects.last;
    second.open();
    fixture.detectChanges();
    expect(container.querySelectorAll('vcl-select-list').length).toBe(2);
    select.close();
    scroll();
    expect(second.isVisible).toBeTrue();
    open();
    input.dispatchEvent(new Event('input'));
    fixture.destroy();
    scroll();
    TestBed.tick();
    expect(container.childElementCount).toBe(0);
  });

  it('disposes the open overlay when leaving the route', async () => {
    const router = await RouterTestingHarness.create();
    const page = await router.navigateByUrl('/addresses', Addresses);
    page.selects.first.open();
    router.detectChanges();
    expect(pane()).toBeTruthy();
    await router.navigateByUrl('/next');
    scroll();
    expect(container.childElementCount).toBe(0);
  });

  it('selects a keyboard match through the list value accessor', () => {
    const control = fixture.componentInstance.controls[0];
    control.setValue('Georgia');
    fixture.detectChanges();
    expect(input.value).toBe('Georgia');
    control.setValue('');
    fixture.detectChanges();
    expect(input.value).toBe('');
    open();
    filter('germ', 1);
    input.dispatchEvent(
      new KeyboardEvent('keyup', { keyCode: 40, bubbles: true })
    );
    fixture.detectChanges();
    expect(pane().querySelector('.highlighted').textContent.trim()).toBe(
      'Germany'
    );
    input.dispatchEvent(
      new KeyboardEvent('keypress', { code: 'Enter', bubbles: true })
    );
    fixture.detectChanges();
    expect(control.value).toBe('Germany');
    expect(control.touched).toBeTrue();
    expect(select.isVisible).toBeFalse();
  });
});
