# Gallery layout investigation

## Resolution

The sections below describe the original failure. The current Angular body uses
one 100% grid column per slide, with images in normal flow centered in their
cells. A percentage translation moves the track to the selected column. The
browser resolves intrinsic image sizes and the available height directly, so
no load callbacks, resize listeners or measurement observers are needed.
The body and thumbnails iterate the live content query. Navigation refreshes
its list and clamps the selected index when projected children change.

Chrome with 450 ms HTTP latency measured zero horizontal error in all seven
examples at 640 px and after a parent-only change to 420 px. At a 390 px
viewport, the largest measured error was below 0.02 px. The constrained
portrait rendered at 160 × 240 px on first load. Selecting the next mixed
slide displayed the 420 × 210 px landscape centered in the same body.

## Original investigation

Checked ng-vcl 955b882f and sibling vcl 7657d2ce. The demo resolves Angular components
from source via tsconfig.json and imports @vcl/vcl through demo/styles.scss.
Installed VCL 3.4.4 differs from the sibling gallery SCSS only by a comment and
a rule hiding arrows at widths up to 600px.

## Component hierarchy

Files below are relative to lib/ng-vcl/src/gallery. Each component uses its
matching .component.ts and .component.html except the inline image template.
index.ts exports the standalone components and VCLGalleryModule.

```text
GalleryComponent (gallery.component)
 ├─ GalleryImageComponent × N (gallery-image.component, projected metadata)
 ├─ GalleryBodyComponent (gallery-body.component)
 │   └─ VCLButtonComponent + VCLIconModule for conditional arrows
 ├─ GalleryFooterComponent (gallery-footer.component, optional counter)
 └─ GalleryThumbnailsComponent (gallery-thumbnails.component)
```

Body, footer and thumbnails accept target or inject the optional parent.
The parent assumes both body and thumbnails exist in ngAfterContentInit.
GalleryImageComponent holds image, thumbnail and alt inputs. Its ng-content
doesn't create the displayed image. GalleryComponent.ngAfterViewInit builds
optional GALLERY_ANIMATIONS factories via AnimationBuilder. No gallery service
or animation factory computes the offsets.

## Rendered DOM (default column, optional elements shown)

```text
vcl-gallery[role=gallery]
 └─ div.gallery.navigation-buttons-on-hover
     ├─ vcl-gallery-image × N
     ├─ vcl-gallery-body.gallery-body-norow
     │   └─ div.gallery-content
     │       ├─ button.gallery-prev-button > vcl-icon
     │       ├─ div.gallery-images-container
     │       │   └─ img.gallery-image[data-index] × N
     │       └─ button.gallery-next-button > vcl-icon
     ├─ vcl-gallery-footer > div.gallery-footer.align-centered
     └─ vcl-gallery-thumbnails.gallery-thumbnails-host
         └─ div.gallery-thumbs > div.gallery-thumbs-container
             └─ div.gallery-thumb-wrapper[.selected] × N > img.gallery-thumb
```

## Style ownership

vcl/packages/vcl/gallery.scss forwards gallery/index.scss in that repository.

```text
Angular binding / class                VCL gallery/index.scss
gallery NgStyle column, NgClass hover → .gallery flex, 100% width and height
body host                             → .gallery-body-norow flex 2, column
content                               → relative, height 100%, overflow hidden
track NgStyle height + translateX     → relative, width 100%, transform transition
image style.left + native src         → absolute, max-width/height 100%,
                                         top 50%, translate(0,-50%)
thumbnails host                       → flex 1, column
thumbs / inner container              → centered flex / scrolling flex with gap
NgClass selected + NgOptimizedImage    → wrapper overlay / object-fit contain
```

Thumbs use priority ngSrc with thumbnail or full image fallback in 100×100 boxes.
The strip centers the group, not each selected item. In row mode the parent
swaps to .gallery-body-row (100% width/height), .gallery-thumbs-vertical and
.gallery-thumbs-container-vertical (column, y scrolling). The horizontal
wrapper and contain rules are nested under the horizontal selectors.

## Loading and positioning

```text
GalleryComponent.ngAfterContentInit
 ├─ images QueryList → snapshot imageArray → body @for → native img
 └─ live images → thumbnails @for and footer count
Body.ngAfterContentChecked → cache first nonempty DOM img list once
native load ──────────────────────┐  (can precede cache)
window resize → same handler ─────┴→ imageLoaded → loadedCount++ → reload
                                      ├─ measure current widths, write left
                                      └─ read content offsetHeight or
                                         reloadUnwrapped (max rendered height)
next Angular check → imageContainerStyle → new track height → image may resize
                                                     ↓
                                        no automatic offset refresh
```

For index i, track width W and measured image width w, reload writes
left = iW + (W − w)/2. translatePosition subtracts selectedImage × W.
The active slide therefore centers exactly if the measurements stay valid.
Image clicks call selectImage and emit galleryImageClick. Thumbnail clicks
call selectImage. Arrows, swipeleft/swiperight and touch swipe delegate to
selectNext/Previous and nextImage/previousImage with optional wrap. One item
defaults to index zero and no arrows unless wrapping. No special centering
branch exists. Additional load events can remeasure earlier slides. Resize
also increments loadedCount, so equality with images.length is unreliable
for enabling the inline transition. The SCSS also specifies a transition.

## Reproduction and evidence

Run npm run dev:demo and open /#/gallery → Layout at a wide desktop size.
Use the local HTTP assets with cache disabled, then repeat with Network
throttling or with cache enabled. Open DevTools before testing so docking
doesn't change the viewport. The existing Demo tab also uses external Picsum.
Click Load data to compare projecting children into an empty gallery with
mounting the whole gallery after fetch. Toggle parent width once. Resize
the window in two discrete steps, pausing between them. Continuous dragging
may skip the visible intermediate state. Toggle width again after centering
to isolate container changes. Use this console probe after each step.

```js
console.table([...document.querySelectorAll('vcl-gallery')].map(g => {
  const find = s => g.querySelector(s)
  const b = find('.gallery-content'), c = find('.gallery-images-container')
  const a = find('.gallery-image'), t = find('.gallery-thumb')
  const center = e => e.getBoundingClientRect().left + e.getBoundingClientRect().width / 2
  return {width:b.clientWidth, body:b.clientHeight, track:c.clientHeight,
    natural:a?.naturalWidth, rendered:a?.clientWidth, left:a?.style.left,
    firstDelta:a && center(a)-center(b), thumbDelta:t && center(t)-center(b),
    transform:getComputedStyle(c).transform,
    justify:getComputedStyle(find('.gallery-thumbs')).justifyContent}
}))
```

Headless Chrome, cache disabled, local HTTP, first slide selected. Measurements
in CSS pixels. Delta is center relative to content center, positive right.

| Stage | Content | Track height | Portrait | Inline left | Delta | Single thumb delta |
|---|---|---:|---|---:|---:|---:|
| Initial constrained | 640×240 | 0 | 0×0 | unset | invisible | 0 |
| Parent only | 420×240 | 0 | 0×0 | unset | invisible | 0 |
| Viewport 1440 → 1400 | 420×240 | 240 | 160×240 | 210 | +80 | 0 |
| Viewport 1400 → 1390 | 420×240 | 240 | 160×240 | 130 | 0 | 0 |

The square PNG went from invisible to 192×192 at left 210 (+96),
then left 114 (centered). Mixed showed the same portrait offsets. Its first
thumb was −116 within a centered three-item strip. Computed justify-content
was center and track matrix was identity until Next translated it by −420.
Repeating with 1200 ms HTTP latency and two parent toggles during loading
also gave +80 then 0 on the two resizes. Cache hits were not independently verified.

Three distinct problems surfaced.

1. **Premature measurement.** The initial inline height is 0px. VCL's
   max-height 100% constrains a loaded image to zero. Even with a stable,
   nonzero content width and height, reload measures width zero before
   committing height. Left becomes half the container width. Once height
   applies, the image grows rightward by its full width and its center
   misses by half that width. A later resize remeasures the final size.
   The automatic-height portrait and landscape remained zero even after
   resizing because reloadUnwrapped derives height from the same collapsed
   images. No ResizeObserver handles parent-only changes.
2. **Initialization race.** At late mount a capture-phase load listener
   saw naturalWidth 240, clientWidth 0, track height 0 and no imgS.
   Chrome logged TypeError reading forEach in GalleryBodyComponent.reload.
   The resize listener calls imageLoaded before ngAfterContentChecked,
   so empty galleries can throw on resize too. This explains why the first
   usable measurement may happen on resize. The visible shift was captured
   on first successful layout, not directly on first paint of the website.
3. **Stale lists.** Late children yielded one thumbnail and zero body
   images after fetch and resize. The live QueryList changed while imageArray
   stayed empty. The DOM cache also never refreshes once initialized.

The demo has no SSR/hydration target in angular.json. No server or hydration
result is claimed. DOM class mutation, geometry reads and missed pre-hydration
load events merit separate coverage. Website-specific timing remains unverified.

## Original proposal (superseded by the verified implementation)

Keep the existing VCL sizing and thumbnail styles. In ng-vcl's body, use
percentage positions for slide centers (i × 100% + 50%) and translate each
image by −50% on both axes, preserving vertical centering. Translate the
full-width track by −selectedImage × 100%. This removes pixel width sampling
from centering. Retain the existing transform transition for navigation.

Handle height separately. Use the available body height where definite.
For auto height derive the tallest fitted intrinsic height from naturalHeight
× min(1, availableWidth / naturalWidth), ignoring unloaded or failed images.
Avoid locking an auto-sized body to its previous height. Observe available
space after browser render, update only on change and disconnect on destroy.
Use current view queries, handle already-complete images and native load/error,
and keep resize separate from load accounting. Use the live projected list
for body and navigation too, clamping selection to the last valid index on
changes. Verify the height strategy in both flex orientations before adoption.

## Regression plan

Use real Chrome Angular component tests with VCL styles. Assert positive
dimensions before checking center deltas within 1 CSS px and intrinsic aspect
ratio within rounding. Check initial load without resize, delayed and cached
loads, reversed load order, empty → populated, replacement/removal, failed
sources, initially hidden → visible, parent-only and viewport changes.
Cover auto and fixed height, row and column, single thumb versus strip center,
selection via click/swipe/arrows, wrap and nonzero initial index. Wait for
actual image completion and settled transitions. Fail on Angular errors.
In an SSR-enabled host compare server markup and hydrated DOM with images
already complete and still pending, checking for mismatch warnings and shifts.
