import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { GalleryComponent } from './gallery.component';
import { GalleryThumbnailsComponent } from './gallery-thumbnails.component';

@Component({
  imports: [GalleryThumbnailsComponent],
  template: `
    <div class="gallery">
      <vcl-gallery-thumbnails
        class="framed compact rounded"
        style="--gallery-thumbnail-width: 72px"
        [disabled]="disabled()"
        [target]="gallery" />
    </div>
  `,
})
class StripHost {
  disabled = signal(false);
  gallery = {
    images: [
      { image: '/first.png', thumbnail: '/thumb.png', alt: 'First' },
      { image: '/second.png', alt: '' },
    ],
    selectedImage: 0,
    selectImage: GalleryComponent.prototype.selectImage,
    imageArray: [{}, {}],
  } as unknown as GalleryComponent;
}

describe('Gallery thumbnails', () => {
  function setup() {
    const fixture = TestBed.createComponent(StripHost);
    fixture.detectChanges();
    const buttons: NodeListOf<HTMLButtonElement> =
      fixture.nativeElement.querySelectorAll('button');
    return { fixture, buttons };
  }

  it('keeps the pressed state, image fallback and selection in sync', () => {
    const { fixture, buttons } = setup();
    expect(buttons[0].type).toBe('button');
    expect(buttons[0].querySelector('img')?.src).toContain('/thumb.png');
    expect(buttons[1].querySelector('img')?.src).toContain('/second.png');
    expect(buttons[1].getAttribute('aria-label')).toBe('Image 2');
    buttons[1].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.gallery.selectedImage).toBe(1);
    expect(buttons[0].getAttribute('aria-pressed')).toBe('false');
    expect(buttons[1].getAttribute('aria-pressed')).toBe('true');
    expect(buttons[1].classList.contains('selected')).toBeTrue();
  });

  it('disables native activation without changing the selection', () => {
    const { fixture, buttons } = setup();
    fixture.componentInstance.disabled.set(true);
    fixture.detectChanges();
    expect(buttons[1].disabled).toBeTrue();
    buttons[1].click();
    expect(fixture.componentInstance.gallery.selectedImage).toBe(0);
  });

  it('honors host classes and sizing overrides', () => {
    const { buttons } = setup();
    const host = buttons[0].closest('vcl-gallery-thumbnails')!;
    expect(
      host.matches('.gallery-thumbnails-host.framed.compact.rounded')
    ).toBeTrue();
    expect(host.getAttribute('style')).toContain('--gallery-thumbnail-width');
  });
});
