import {
  Component,
  ElementRef,
  Input,
  Optional,
  Inject,
  forwardRef,
  ViewChild,
  HostListener,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
} from '@angular/core';
import { GalleryComponent } from './gallery.component';
import { GalleryImageComponent } from './gallery-image.component';

import { VCLIconModule } from '../icon';
import { VCLButtonComponent } from '../button/button.component';

// Defer the parent reference because the gallery also queries its children.
type GalleryTarget = GalleryComponent;

@Component({
  selector: 'vcl-gallery-body',
  templateUrl: 'gallery-body.component.html',
  host: { class: 'gallery-body-norow' },
  styles: `
    :host {
      min-width: 0;
      min-height: 0;
    }

    /* Each slide spans one viewport. In-flow images size an auto-height gallery. */
    .gallery-content .gallery-images-container {
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: 100%;
      grid-template-rows: minmax(0, 1fr);
      place-items: center;
    }

    .gallery-images-container .gallery-image {
      position: static;
      transform: none;
    }
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [VCLButtonComponent, VCLIconModule],
})
export class GalleryBodyComponent {
  @Input()
  target: GalleryTarget;

  @Output() galleryImageClick = new EventEmitter<GalleryImageComponent>();

  @ViewChild('imageContainer', { static: true })
  imageContainer: ElementRef;

  @ViewChild('galleryContent', { static: true })
  galleryContent: ElementRef;

  private swipeCoord?: [number, number];
  private swipeTime?: number;

  constructor(
    @Optional()
    @Inject(forwardRef(() => GalleryComponent))
    parent: GalleryTarget,
    public elem: ElementRef
  ) {
    if (this.target == null) {
      this.target = parent;
    }
  }

  @HostListener('swipeleft')
  onSwipeLeft() {
    this.selectNext();
  }

  @HostListener('swiperight')
  onSwipeRight() {
    this.selectPrevious();
  }

  selectNext(): void {
    this.target.selectNext();
  }

  selectPrevious(): void {
    this.target.selectPrevious();
  }

  swipe(e: TouchEvent, when: string): void {
    const coord: [number, number] = [
      e.changedTouches[0].clientX,
      e.changedTouches[0].clientY,
    ];
    const time = new Date().getTime();

    if (when === 'start') {
      this.swipeCoord = coord;
      this.swipeTime = time;
    } else if (when === 'end') {
      const direction = [
        coord[0] - this.swipeCoord[0],
        coord[1] - this.swipeCoord[1],
      ];
      const duration = time - this.swipeTime;

      if (
        duration < 1000 &&
        Math.abs(direction[0]) > 30 &&
        Math.abs(direction[0]) > Math.abs(direction[1] * 3)
      ) {
        const swipe =
          direction[0] < 0 ? this.selectNext() : this.selectPrevious();
      }
    }
  }
}
