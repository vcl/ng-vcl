import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { VCLGalleryModule } from './index';

@Component({
  imports: [VCLGalleryModule],
  template: `
    <div style="width: 320px" [style.height.px]="height()">
      <vcl-gallery [row]="row()">
        @if (visible()) {
          <vcl-gallery-image
            [image]="portrait"
            thumbnail="/thumb.png"
            alt="Portrait" />
        }
        @if (multiple()) {
          <vcl-gallery-image [image]="wide" thumbnail="/thumb.png" alt="Wide" />
        }
        <vcl-gallery-body />
        <vcl-gallery-thumbnails />
      </vcl-gallery>
    </div>
  `,
})
class LayoutHost {
  height = signal<number | null>(270);
  visible = signal(true);
  row = signal(false);
  multiple = signal(false);
  portrait = this.source(240);
  wide = this.source(720);

  private source(width: number) {
    return (
      'data:image/svg+xml,' +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="360"><rect width="100%" height="100%"/></svg>`
      )
    );
  }
}

describe('Gallery layout', () => {
  function setup() {
    TestBed.configureTestingModule({ providers: [provideNoopAnimations()] });
    return TestBed.createComponent(LayoutHost);
  }

  function check(root: HTMLElement) {
    const image = root.querySelector('.gallery-image')!.getBoundingClientRect();
    const body = root
      .querySelector('.gallery-content')!
      .getBoundingClientRect();
    const thumb = root.querySelector('.gallery-thumb')!.getBoundingClientRect();
    expect(image.width).toBeGreaterThan(0);
    expect(image.height).toBeLessThanOrEqual(body.height + 1);
    expect(Math.abs(image.width * 1.5 - image.height)).toBeLessThan(1);
    for (const item of [image, thumb]) {
      expect(
        Math.abs(item.left + item.width / 2 - body.left - body.width / 2)
      ).toBeLessThan(1);
    }
  }

  it('centers in the body beside a vertical thumbnail strip', async () => {
    const fixture = setup();
    fixture.componentInstance.row.set(true);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    const image = root.querySelector<HTMLImageElement>('.gallery-image')!;
    await image.decode();
    const box = image.getBoundingClientRect();
    const body = root
      .querySelector('.gallery-content')!
      .getBoundingClientRect();
    expect(root.querySelector('.gallery-thumbs-vertical')).toBeTruthy();
    expect(box.width).toBeGreaterThan(0);
    expect(box.left + box.width / 2).toBeCloseTo(body.left + body.width / 2, 0);
    expect(box.top + box.height / 2).toBeCloseTo(body.top + body.height / 2, 0);
  });

  for (const height of [270, null]) {
    it('centers on load and parent resize with height ' + height, async () => {
      const fixture = setup();
      fixture.componentInstance.height.set(height);
      fixture.detectChanges();
      const root: HTMLElement = fixture.nativeElement;
      await root.querySelector<HTMLImageElement>('.gallery-image')!.decode();
      fixture.detectChanges();
      check(root);
      (root.firstElementChild as HTMLElement).style.width = '150px';
      check(root);
    });
  }

  it('centers a selected landscape slide and recovers when it is removed', async () => {
    const fixture = setup();
    const host = fixture.componentInstance;
    host.multiple.set(true);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    const track = root.querySelector<HTMLElement>('.gallery-images-container')!;
    track.style.transition = 'none';
    const images = root.querySelectorAll<HTMLImageElement>('.gallery-image');
    await Promise.all(Array.from(images, image => image.decode()));
    root.querySelector<HTMLButtonElement>('.gallery-next-button')!.click();
    fixture.detectChanges();
    expect(root.querySelector('.selected img')?.getAttribute('alt')).toBe(
      'Wide'
    );
    for (const width of [320, 190]) {
      (root.firstElementChild as HTMLElement).style.width = width + 'px';
      const slide = images[1].getBoundingClientRect();
      const body = root
        .querySelector('.gallery-content')!
        .getBoundingClientRect();
      expect(slide.width).toBeCloseTo(width, 0);
      expect(slide.height).toBeCloseTo(width / 2, 0);
      expect(slide.left).toBeCloseTo(body.left, 0);
    }
    host.multiple.set(false);
    fixture.detectChanges();
    expect(root.querySelectorAll('.gallery-image').length).toBe(1);
    check(root);
  });

  it('renders projected images added after initialization', async () => {
    const fixture = setup();
    fixture.componentInstance.visible.set(false);
    fixture.detectChanges();
    fixture.componentInstance.visible.set(true);
    fixture.detectChanges();
    const image = fixture.nativeElement.querySelector('.gallery-image');
    expect(image).toBeTruthy();
    if (image) {
      await image.decode();
      check(fixture.nativeElement);
    }
  });
});
