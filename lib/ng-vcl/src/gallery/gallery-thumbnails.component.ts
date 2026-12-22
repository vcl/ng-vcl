import {
  booleanAttribute,
  Component,
  ElementRef,
  Input,
  Optional,
  Inject,
  forwardRef,
  ChangeDetectionStrategy,
} from '@angular/core';
import { GalleryComponent } from './gallery.component';
import { NgOptimizedImage } from '@angular/common';

// Defer the parent reference because the gallery also queries its children.
type GalleryTarget = GalleryComponent;

@Component({
  selector: 'vcl-gallery-thumbnails',
  templateUrl: 'gallery-thumbnails.component.html',
  host: { class: 'gallery-thumbnails-host' },
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [NgOptimizedImage],
})
export class GalleryThumbnailsComponent {
  @Input()
  galleryTitle: string;
  @Input({ transform: booleanAttribute })
  disabled = false;
  @Input()
  target: GalleryTarget;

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
}
