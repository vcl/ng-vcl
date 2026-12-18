import {
  Component,
  Input,
  HostBinding,
  ViewChild,
  ElementRef,
  HostListener,
  ContentChild,
  ChangeDetectorRef,
  Output,
  EventEmitter,
  OnDestroy,
  ChangeDetectionStrategy,
  ViewContainerRef,
  TemplateRef,
  Injector,
  forwardRef,
  AfterContentInit,
  afterNextRender,
  type AfterRenderRef,
  ViewEncapsulation,
} from '@angular/core';
import { merge, Subscription, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ESCAPE, UP_ARROW, DOWN_ARROW, TAB } from '@angular/cdk/keycodes';
import { Overlay } from '@angular/cdk/overlay';
import { Directionality } from '@angular/cdk/bidi';
import { TemplatePortal } from '@angular/cdk/portal';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { TemplateLayerRef, LayerConfig } from '../layer/index';
import { SelectListItem, VCLSelectListComponent } from '../select-list/index';
import {
  EmbeddedInputFieldLabelInput,
  FORM_CONTROL_EMBEDDED_LABEL_INPUT,
} from '../input/index';
import { VCLIconComponent } from '../icon';
import { VCLButtonComponent } from '../button';
import { VCLOffClickDirective } from '../off-click';
import { VCLInputDirective } from '../input/input.directive';
import { VCLInputFieldComponent } from '../input/input-field.component';

@Component({
  selector: 'vcl-select',
  templateUrl: 'select.component.html',
  styleUrls: ['select.component.scss'],
  encapsulation: ViewEncapsulation.None,
  exportAs: 'vclSelect',
  // Projected option text can change without a new item or select input.
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [
    // FormControlState,
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => VCLSelectComponent),
      multi: true,
    },
    {
      provide: FORM_CONTROL_EMBEDDED_LABEL_INPUT,
      useExisting: forwardRef(() => VCLSelectComponent),
    },
  ],
  imports: [
    VCLInputDirective,
    VCLInputFieldComponent,
    VCLIconComponent,
    VCLButtonComponent,
    VCLOffClickDirective,
  ],
})
export class VCLSelectComponent
  extends TemplateLayerRef<any, SelectListItem>
  implements AfterContentInit, OnDestroy, EmbeddedInputFieldLabelInput
{
  constructor(
    injector: Injector,
    private _dir: Directionality,
    private overlay: Overlay,
    protected viewContainerRef: ViewContainerRef,
    private elementRef: ElementRef<HTMLElement>,
    private cdRef: ChangeDetectorRef
  ) {
    super(injector);
  }

  private stateChangedEmitter = new Subject<void>();
  private _listStateSub?: Subscription;
  private pendingPosition?: AfterRenderRef;
  private _focused = false;
  prependedElements = 0;

  @ContentChild(VCLSelectListComponent)
  selectList: VCLSelectListComponent;

  @ViewChild('input', { read: ElementRef, static: true })
  input: ElementRef<HTMLInputElement>;

  @ViewChild('innerList', { static: true })
  templateRef: TemplateRef<any>;

  @HostBinding('attr.role')
  attrRole = 'listbox';

  @HostBinding('class.select')
  @HostBinding('class.input-field')
  @HostBinding('class.no-border')
  _hostClasses = true;

  @Input()
  tabindex = 0;

  @Input()
  width?: number | string;

  @Input()
  height?: number | string;

  @Input()
  maxHeight?: number | string;

  @Input()
  placeholder?: string;

  @Input()
  search = false;

  @Output()
  afterClose = new EventEmitter<any | any[]>();

  @Output()
  searchValue = new EventEmitter<string | undefined>(undefined);

  @Input()
  clearable = false;

  get stateChanged() {
    return this.stateChangedEmitter.asObservable();
  }

  @HostBinding('attr.tabindex')
  get attrTabindex() {
    return this.isDisabled ? undefined : this.tabindex;
  }

  @HostBinding('class.focused')
  get isFocused() {
    return this._focused || this.isAttached;
  }

  @HostBinding('class.disabled')
  get isDisabled() {
    return this.selectList.isDisabled;
  }

  get isLabelFloating() {
    return !this.isAttached && this.inputValue.length === 0;
  }

  controlType = 'select';
  materialModifierClass = undefined;

  get listEmpty(): boolean {
    if (this.selectList) {
      return this.selectList.allItemsHidden();
    }

    return false;
  }

  get elementId() {
    return this.selectList.elementId;
  }
  get value() {
    return this.selectList.value;
  }

  @HostBinding('class.error')
  get hasError() {
    return this.selectList.hasError;
  }

  @HostListener('focus')
  onFocus() {
    if (this.isDisabled) {
      return;
    }
    this._focused = true;
    this.selectList.search = undefined;
    if (!this.isAttached) {
      this.clearSearchInput();
      this.open();
      this.selectList.manageScroll();
    }
    this.stateChangedEmitter.next();
  }

  @HostListener('blur')
  onBlur() {
    this._focused = false;
    this.selectList.search = undefined;
    this.selectList.onTouched();
    this.selectList.selectHighlighted();
    this.stateChangedEmitter.next();
  }

  @HostListener('keyup', ['$event'])
  onKeyUp(event: KeyboardEvent) {
    const code = event.keyCode;
    if (code === ESCAPE) {
      this.close();
      this.elementRef.nativeElement.blur();
    } else if (code === UP_ARROW) {
      this.selectList && this.selectList.highlightPrev();
      event.preventDefault();
      return false;
    } else if (code === DOWN_ARROW) {
      if (this.isAttached) {
        this.selectList && this.selectList.highlightNext();
      } else {
        if (!this.isAttached) {
          this.open();
          this.selectList.manageScroll();
        }
      }
      event.preventDefault();
      return false;
    }
  }

  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    const code = event.keyCode;
    if (code === TAB) {
      this.close();
    }
  }

  @HostListener('keypress', ['$event'])
  onKeyPress(event: KeyboardEvent) {
    const code = event.code || event.key;
    if (this.selectList && code === 'Enter') {
      event.preventDefault();
      this.selectList.selectHighlighted();
    }
  }

  get inputValue() {
    if (!this.selectList) {
      return '';
    }

    if (this.search && this.isFocused) {
      return this.selectList.search || '';
    }

    if (this.selectList.selectionMode === 'single') {
      const items = this.selectList.items;
      const item = items.find(_item => this.selectList.value === _item.value);
      return item ? item.label : this.placeholder || '';
    } else {
      const value = Array.isArray(this.selectList.value)
        ? this.selectList.value
        : [];
      const items = this.selectList.items;
      const labels = items
        .filter(item => value.includes(item.value))
        .map(item => item.label);
      return labels.length === 0 ? '' : labels.join(', ');
    }
  }

  createPortal() {
    return new TemplatePortal(this.templateRef, this.viewContainerRef);
  }

  @HostListener('click')
  onClick() {
    if (this.isDisabled) {
      return;
    }
    this.selectList.search = undefined;
    if (!this.isAttached) {
      this.clearSearchInput();
      this.open();
      this.selectList.manageScroll();
      this.input.nativeElement.focus();
    } else {
      this.close();
    }
  }

  createLayerConfig(...configs: LayerConfig[]): LayerConfig {
    return super.createLayerConfig(
      {
        closeOnEscape: true,
        hasBackdrop: false,
        closeOnBackdropClick: true,
        scrollStrategy: this.overlay.scrollStrategies.reposition({
          autoClose: true,
        }),
        direction: this._dir,
        width:
          this.width !== undefined
            ? this.width
            : this.elementRef.nativeElement.getBoundingClientRect().width,
        height: this.height,
        maxHeight: this.maxHeight,
        backdropClass: 'cdk-overlay-transparent-backdrop',
        panelClass: ['pop-over', 'vcl-select-panel'],
        positionStrategy: this.overlay
          .position()
          .flexibleConnectedTo(this.elementRef)
          .withPositions([
            {
              originX: 'start',
              originY: 'bottom',
              overlayX: 'start',
              overlayY: 'top',
            },
            {
              originX: 'start',
              originY: 'top',
              overlayX: 'start',
              overlayY: 'bottom',
            },
          ])
          .withGrowAfterOpen(true)
          .withPush(false),
      },
      ...configs
    );
  }

  onLabelClick(): void {
    if (this.isAttached) {
      return;
    }
    this.open();
    this.selectList.manageScroll();
  }

  ngAfterContentInit(): void {
    this._listStateSub = merge(
      this.selectList.valueChange,
      this.selectList.itemsChange,
      this.selectList.stateChanged
    ).subscribe(() => {
      this.cdRef.markForCheck();
      this.stateChangedEmitter.next();
    });
  }

  protected afterAttached(): void {
    this.selectList.valueChange
      .pipe(takeUntil(this.afterClose))
      .subscribe(value => {
        if (this.isAttached) {
          if (this.selectList.selectionMode === 'single') {
            this.close(value);
          } else {
            this.cdRef.markForCheck();
          }
          this.stateChangedEmitter.next();
        }
        this.cdRef.markForCheck();
      });
    this.stateChangedEmitter.next();
  }

  protected afterDetached(result) {
    this.pendingPosition?.destroy();
    this.pendingPosition = undefined;
    this.afterClose.emit(this.selectList.value);
    if (!this.isDestroyed) {
      this.cdRef.markForCheck();
      this.cdRef.detectChanges();
    }
    this.stateChangedEmitter.next();
  }

  ngOnInit(): void {
    if (this.input) {
      let prependedElements = 0;
      let sibling: Element = this.input.nativeElement;
      while ((sibling = sibling.previousElementSibling)) {
        prependedElements++;
      }
      this.prependedElements = prependedElements;
    }
  }

  ngOnDestroy() {
    this._listStateSub?.unsubscribe();
    this.stateChangedEmitter.complete();
    this.destroy();
  }

  inputChange(event: KeyboardEvent) {
    if (!this.search) {
      return;
    }

    if (event.code === 'Enter') {
      const firstNotHidden = this.selectList.items.find(
        i => !this.selectList.isItemHidden(i)
      );
      if (firstNotHidden) {
        this.selectList.selectItem(firstNotHidden);
        this.input.nativeElement.blur();
      }
    }
  }

  searchChange() {
    if (!this.search) {
      return;
    }
    this.selectList.search = this.input.nativeElement.value;
    if (this.isAttached && !this.pendingPosition) {
      // Projected items apply their visibility bindings during change detection.
      this.pendingPosition = afterNextRender(
        () => {
          this.pendingPosition = undefined;
          this.updatePosition();
        },
        { injector: this.injector }
      );
    }
    this.searchValue.next(this.input.nativeElement.value);
  }

  private clearSearchInput() {
    if (this.search) {
      this.input.nativeElement.value = '';
    }
  }

  clearSelection(event: MouseEvent) {
    this.selectList.selectItem(undefined);
    this.close();
    event.preventDefault();
    event.stopPropagation();
    if ('blur' in document.activeElement) {
      // @ts-ignore
      document.activeElement.blur();
    }
  }
}
