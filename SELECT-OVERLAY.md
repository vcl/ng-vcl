# Searchable select investigation

## Component architecture

Paths below are relative to `lib/ng-vcl/src`. In the sibling website,
`src/app/pages/shop/checkout/account/account-page.component.html` uses the
address template for billing and shipping. Lines 262–278 bind country IDs
to the list and render country names. The select advertises NG_VALUE_ACCESSOR
but the actual ControlValueAccessor here is VCLSelectListComponent
(writeValue, registerOnChange, registerOnTouched and setDisabledState).

```mermaid
flowchart TD
  Account -->|address template| S[VCLSelectComponent]
  S --> I[vcl-input-field and searchable input]
  S -->|ContentChild| L[VCLSelectListComponent]
  Form[countryId FormControl] <-->|CVA| L
  L -->|ContentChildren| Item[VCLSelectListItemComponent]
  S -->|extends| T[TemplateLayerRef]
  T --> B[LayerRef]
  B --> O[CDK Overlay]
```

## DOM while open

```mermaid
flowchart TD
  body --> checkout --> host[vcl-select origin] --> input
  body --> container[cdk-overlay-container]
  container --> box[Connected bounding box and native popover host]
  box --> pane[cdk-overlay-pane layer-box pop-over]
  pane --> wrapper[innerList div with vclOffClick]
  wrapper --> list[vcl-select-list] --> items[vcl-select-list-item]
```

The native popover enters the browser top layer while retaining its DOM parent.
The select uses its own template in select/select.component.html, bypassing
popover/popover.directive.ts.

## Opening and closing

```mermaid
sequenceDiagram
  participant S as Select
  participant L as LayerRef
  participant O as OverlayRef
  S->>L: open on focus, click or keyboard
  L->>S: createLayerConfig with host width and direction
  L->>O: attach TemplatePortal
  O->>O: enable scrolling and position after render
  L->>S: afterAttached subscribes to valueChange
  S->>L: close on selection, Escape or off-click
  L->>O: detach
  O-->>L: detachments
  L->>S: afterDetached emits afterClose and checks view
  S->>L: ngOnDestroy calls destroy
  L->>O: dispose
```

layer/layer-ref.ts merges close requests and CDK detachments with take(1).
The NgZone.onStable Escape/backdrop listener is unsubscribed on close.
The website uses provideZoneChangeDetection in src/main.ts and has an SSR
target. No client hydration provider was found in the bootstrap path.
Opening and measurement here are browser interactions. SSR was not exercised.

## Filtering

```mermaid
sequenceDiagram
  participant I as Input
  participant S as OnPush select
  participant L as Projected list
  participant B as Browser
  I->>S: input (keyup in website 3.4.4)
  S->>L: set search and emit searchValue on select
  L->>L: isItemHidden compares labels and optional values
  L->>B: item isHidden host binding toggles hide
  B->>B: flex alignment shrinks pane on current side
  Note over S,B: Baseline has no explicit post-filter positioning
  B->>S: scroll or resize
  S->>B: CDK recalculates connected position
```

See select/select.component.ts searchChange and inputChange,
select-list/select-list.component.ts and
select-list/components/select-list-item.component.ts. Filtering preserves the
options in the DOM. Existing positions prefer below then above, with flexible
dimensions, no lock and push disabled. A shrinking pane can remain aligned
without recalculating which side fits.

## Scroll subscription

```mermaid
sequenceDiagram
  participant O as OverlayRef
  participant R as RepositionScrollStrategy
  participant D as ScrollDispatcher
  O->>R: constructor attaches overlay reference
  O->>R: portal attach enables strategy
  R->>D: subscribe to scrolled
  D-->>R: scroll
  R->>O: updatePosition and check autoClose
  O->>R: detach disables strategy
  R->>D: unsubscribe
  O->>R: disposal releases strategy
```

## Independent failures

```mermaid
flowchart TD
  A[Website 3.4.4 sets entire host class] --> B[Missing cdk-overlay-popover]
  B --> C[Absolute top-layer box receives viewport coordinates]
  C --> D[Gap equals document scroll even after filtering]
  E[LayerRef reopens detached overlay] --> F[updateScrollStrategy replaces strategy]
  F --> G[hasAttached false skips strategy.attach]
  G --> H[OverlayRef.attach enables new strategy]
  H --> I[Scroll calls updatePosition on undefined reference]
```

In the website's node_modules/@vcl/ng-vcl/fesm2022/vcl-ng-vcl.mjs,
LayerRef.open replaces the class at line 2938. Commit e1d57174 already
preserves it with classList.add in this repository. The global
[popover] reset in select.component.scss can also override native and CDK
styles depending on stylesheet order. Both the website and demo import
overlay-prebuilt.css.

Both installed CDKs implement the sequence above in
node_modules/@angular/cdk/fesm2022/_overlay-module-chunk.mjs.
The failing reference belongs to RepositionScrollStrategy.enable's
subscription. The previous subscription was disabled. A fresh strategy
was enabled without its reference. No sharing, disposed overlay reuse,
delayed event or teardown race is required.

## Chromium reproduction before changes

Bundle an isolated Angular host with VCLIconModule, VCLSelectModule and
VCLSelectListModule, zone change detection, CDK CSS and the website's compiled
src/styles.scss. Use a 260px wide searchable select with Germany, Georgia,
Algeria and 200 numbered Country labels. At 900 × 700 place the host at
document (108,658), scroll to 220, open, type ge then germ, scroll 50 more,
close, reopen and dispatch a document scroll. Allow Angular to render between
steps. Read getBoundingClientRect and getComputedStyle. Rounded x,y,w,h follow.

| Element | Closed | Open | ge | germ | Scroll |
|---|---|---|---|---|---|
| Select |108,438,260,40|108,438,260,40|108,438,260,40|108,438,260,40|108,388,260,40|
| Input |110,432,218,36|110,432,218,36|110,432,218,36|110,432,218,36|110,382,218,36|
| Container |absent|0,0,894,700|0,0,894,700|0,0,894,700|0,0,894,700|
| Box |absent|108,-220,786,438|108,-220,786,438|108,-220,786,438|108,158,786,272|
| Pane |absent|108,-220,260,438|108,97,260,121|108,176,260,42|108,158,260,42|
| Wrapper and list |absent|109,-219,258,436|109,98,258,119|109,177,258,40|109,159,258,40|

Select relative flex overflow hidden, input static block clip, container fixed
block, box absolute flex, pane static flex max-height 100% overflow auto,
wrapper static block overflow visible, list static block max-height 100%
overflow auto. The initial list scrollHeight was 8079px. The list already
scrolls internally. The pane ends at 218 instead of 438. After scroll it
starts at 158 instead of 428. The position strategy chose a valid side twice.

Website Angular 21.2.5 / CDK 21.2.3 and workspace Angular 22.2.4 / CDK 22.2.5
each match major versions but both exceed NG-VCL's declared Angular 20 and
CDK 20.2.10 peers. With the workspace build and VCL theme the box was fixed,
the pane ended at y=458 for all three counts and moved below to y=445 after
scrolling the origin to y=408. Both builds threw on reopen and scroll.

## Proposed changes

Keep host classes, remove the broad popover reset, set a select-specific
height cap within the flexible box and allow growth on clearing. Re-evaluate
positions after rendered input changes. Give each detached layer a fresh
overlay on reopen so its configured strategy is attached by the constructor.
Retain the live-layer update path. Exercise scrolling and geometry in Chromium.

## Verification after changes

Repeated the scrolled reproduction with the website theme and rebuilt
workspace library on Angular 22. The fixed host and 20rem cap produced these
rectangles. Origin, input and container match the previous measurements.

| Element | Open | ge | germ | Scroll |
|---|---|---|---|---|
| Box |108,0,786,438|108,478,786,222|108,478,786,222|108,428,786,272|
| Pane |108,118,260,320|108,478,260,121|108,478,260,42|108,428,260,42|
| Wrapper and list |109,119,258,318|109,479,258,119|109,479,258,40|109,429,258,40|

The full list scrolled within 318px. The field and pane shared an edge in
every state. Reopening and scrolling produced no exception.
select.component.ts schedules one afterNextRender callback per pending
search render and cancels it on detachment. The CDK viewport subscription
still handles resize. Explicit maxHeight inputs override the CSS default.

Run `npm run build:ng-vcl` and `npm test` with a supported Node release
and Chrome available to Karma. Seven specs passed at each of 1280 × 800
and 390 × 844 in Chromium 143. The narrow viewport simulates screen size
only. The test uses a resize event and a moved field for responsive reflow.
The website still consumes its installed package. No website dependency,
form, filtering or application state changes were made.
