import { Component, signal } from '@angular/core';
import { VCLGalleryModule } from '@vcl/ng-vcl';

@Component({
  imports: [VCLGalleryModule],
  template: `
    <button type="button" (click)="narrow = !narrow">
      Toggle parent width
    </button>
    <button type="button" (click)="load()">Load data</button>
    @for (example of examples; track example.name) {
      <h3>{{ example.name }}</h3>
      @if (example.name !== 'Late mount' || ready()) {
        <div
          [style.width.px]="narrow ? 420 : 640"
          style="max-width: 100%"
          [style.height.px]="example.height">
          <vcl-gallery>
            @for (src of example.sources; track src) {
              @if (example.name !== 'Late children' || ready()) {
                <vcl-gallery-image [image]="src" [alt]="src" />
              }
            }
            <vcl-gallery-body />
            <vcl-gallery-thumbnails />
          </vcl-gallery>
        </div>
      }
    }
  `,
})
export class GalleryLayoutComponent {
  narrow = false;
  ready = signal(false);
  portrait = 'gallery-240x360.svg';
  wide = 'gallery-800x400.svg';
  examples = [
    { name: 'Portrait', sources: [this.portrait] },
    { name: 'Wide', sources: [this.wide] },
    { name: 'Constrained', height: 360, sources: [this.portrait] },
    { name: 'Square', height: 360, sources: ['android-chrome-192x192.png'] },
    {
      name: 'Mixed',
      height: 360,
      sources: [this.portrait, this.wide, 'android-chrome-192x192.png'],
    },
    { name: 'Late children', sources: [this.portrait] },
    { name: 'Late mount', sources: [this.portrait] },
  ];

  async load() {
    const response = await fetch(this.portrait);
    if (response.ok) {
      await response.blob();
      this.ready.set(true);
    }
  }
}
