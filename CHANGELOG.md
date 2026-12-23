# [3.5.0](https://github.com/vcl/ng-vcl/compare/v3.4.8...v3.5.0) (2026-12-23)

### Bug Fixes

* **gallery:** center responsive slides and synchronize projected images ([abbbb4a](https://github.com/vcl/ng-vcl/commit/abbbb4a8584348b01d498a64f5476a01f366ab89))
* **gallery:** change gallery scroll icon ([f7f8477](https://github.com/vcl/ng-vcl/commit/f7f84775e653acb03f67e1f411a445185a0ebd4c))

### Features

* **gallery:** support accessible customizable thumbnail buttons ([e5e0743](https://github.com/vcl/ng-vcl/commit/e5e0743ddba75851b0a9b06a5f609b33129db679))

## [3.4.8](https://github.com/vcl/ng-vcl/compare/v3.4.7...v3.4.8) (2026-12-19)

**Compatibility** — The package now declares Angular `^22.2.4` (including `@angular/platform-browser`) and CDK `^22.2.5` as peers. The previous release declared Angular 20 despite building with Angular 22.

### Bug Fixes

* **layer:** bind scroll strategies to fresh overlays on reopen ([68c553a](https://github.com/vcl/ng-vcl/commit/68c553af17b36d0bfbfd4fdd6900445bd0c09a76))
* **ng-vcl:** align published Angular and CDK peer ranges with Angular 22 ([8d05ca1](https://github.com/vcl/ng-vcl/commit/8d05ca11fd1aed04b66bfd11710ce0c646cb7c8f))
* **select:** constrain dropdown height and reposition after filtering ([19713a4](https://github.com/vcl/ng-vcl/commit/19713a4fe1d884ca508e8fce0bed16706fbf4c9d))
* **select:** fix docs build for type ref ([4792a19](https://github.com/vcl/ng-vcl/commit/4792a1926559ee33f20ae755e41ae9ef49f2083e))
* **select:** synchronize selection with form values and dynamic options ([83ca467](https://github.com/vcl/ng-vcl/commit/83ca467cd17ee187afa1da806d1eb991187502cc))

## [3.4.5](https://github.com/vcl/ng-vcl/compare/v3.4.4...v3.4.5) (2026-08-24)

### Bug Fixes

* **date-picker:** styling for overlay border and background-color ([02729e4](https://github.com/vcl/ng-vcl/commit/02729e47da528be6eeee27f097abf45985ecc551))
* **data-list:** fix input typo `dividier` ([b90ffba](https://github.com/vcl/ng-vcl/commit/b90ffbaf9fbc18945bee9617a5d20625410e4fa7))
* fix relative imports in demos ([bfdbf47](https://github.com/vcl/ng-vcl/commit/bfdbf4757a4f0b4e30f82c1ebb975e86d1561d05))

### Features

* add backward compatible NgModule support to ng-vcl modules ([e3d1d6e](https://github.com/vcl/ng-vcl/commit/e3d1d6e30008410aa9fa0f1e7af97fced226a451))

### Chores

* update Angular CDK ([0091563](https://github.com/vcl/ng-vcl/commit/00915638607f13a9592cb41a21a8ac90edec8863))
* update Angular ([0904e6e](https://github.com/vcl/ng-vcl/commit/0904e6eaa6f94f8c79d36c03f9b0c9ce71f75b68))
* fix overlay CDK styles ([d41ea0c](https://github.com/vcl/ng-vcl/commit/d41ea0c271a453bdecc0b05a7916379d02968a65))
* **date-picker:** update demo route ([a8af97a](https://github.com/vcl/ng-vcl/commit/a8af97a37bca4076f00293f6cd415d5e22b7d3e1))
* rename control name ([917289a](https://github.com/vcl/ng-vcl/commit/917289aa4eadbb2811cfb421e6d0f2572ac09d11))
* **data-list:** add backward compatible module ([fb48636](https://github.com/vcl/ng-vcl/commit/fb4863683a1d8992cef8148d840a4ab7b719d40c))
* **checkbox:** add backward compatible module ([0759d47](https://github.com/vcl/ng-vcl/commit/0759d47abed7aafae2bab3d5890fd3b1edda61ff))
* **button:** add backward compatible module ([a8070c2](https://github.com/vcl/ng-vcl/commit/a8070c2f94958734060a01e9fb478e557f58c329))
* **busy-indicator:** add backward compatible module ([564f3fa](https://github.com/vcl/ng-vcl/commit/564f3faf9acf8933afea54ab4de9b6ef5d175145))
* **badge:** add backward compatible module ([0f39286](https://github.com/vcl/ng-vcl/commit/0f3928688ab9c8b3615a129a61338d28d0025c94))
* **alert:** add backward compatible module ([dedaa78](https://github.com/vcl/ng-vcl/commit/dedaa781a358fea05c2574986a55933c1d8c7a79))
* convert `*ngIf` and `*ngFor` usages to `@if` and `@for` ([768d9d8](https://github.com/vcl/ng-vcl/commit/768d9d808ab5825b265a77156e94d73ed7a44344))
* update README and remove unused export ([f4a7bcf](https://github.com/vcl/ng-vcl/commit/f4a7bcf7c8286fc02351ab692b6a9410be4d3841))
* update demo component to use `@if` ([a8b8295](https://github.com/vcl/ng-vcl/commit/a8b82955a2129eab77b7461ff388516d982688e8))
* fix relative imports ([a5e8451](https://github.com/vcl/ng-vcl/commit/a5e8451825230dbcaa8b4ef33507dae436321fb2))
* fix import statements in demos ([4ac7f5b](https://github.com/vcl/ng-vcl/commit/4ac7f5bdcc39d6ba42055dab796f580f009fcd19))
* **radio-button:** refactor duplicate code and NgModule ([6c9ee3b](https://github.com/vcl/ng-vcl/commit/6c9ee3b297f99a567e5b897e18171ec0c40c51f5))
* bootstrap using standalone APIs ([3f5d019](https://github.com/vcl/ng-vcl/commit/3f5d019014ceebece5fe04bef86f9cb4e28fa724))
* refactor to standalone ([bde1654](https://github.com/vcl/ng-vcl/commit/bde1654ebec04a9bde9577b4e8b40c2de1a593f1))
* convert component directives to standalone ([5dddfc1](https://github.com/vcl/ng-vcl/commit/5dddfc1ceb19caae16a1e264fa0cf0ec5ab0b169))
* update packages and TypeScript configuration ([0d82fc7](https://github.com/vcl/ng-vcl/commit/0d82fc714362a31a65741238f491e563a443ec81))
* install ESLint and Prettier tooling ([d40005d](https://github.com/vcl/ng-vcl/commit/d40005dbf20b245aa85f2516daf9ab6d76b97a22))
* update `ngx-markdown` ([998b033](https://github.com/vcl/ng-vcl/commit/998b033b0323d56191d7e36a511be35c965e614a))
* loosen compiler checks and resolve build configuration errors ([a6121f3](https://github.com/vcl/ng-vcl/commit/a6121f38cc79d19f0e6e970430045615eb6209b9))
* upgrade Angular CLI to v22 ([a4ee0b9](https://github.com/vcl/ng-vcl/commit/a4ee0b93eba0f542ffe3f743fc5ed223fd36138b))
* reinstall dependencies ([546cc2e](https://github.com/vcl/ng-vcl/commit/546cc2e46970dc23a45ee30e70704cb600d3e689))
* sync `package-lock.json` ([eeb2ec3](https://github.com/vcl/ng-vcl/commit/eeb2ec39d8d311b7587a776dddc87964a979c406))


## [3.4.4](https://github.com/vcl/ng-vcl/compare/v3.4.3...v3.4.4) (2026-03-07)


### Bug Fixes

* **panel:** replace ngIf with for ([1e6d80b](https://github.com/vcl/ng-vcl/commit/1e6d80ba645c2fcb32d07cae5c9c05947c8bd617))
* **select:** remove readonly class ([0f55e6a](https://github.com/vcl/ng-vcl/commit/0f55e6a15e63bf00ad8768c5fe12f1643f24dc16))
* **select:** remove useragent popover style and add disable style to buttons ([a68475d](https://github.com/vcl/ng-vcl/commit/a68475d8f97430778fa92ea0a49237f4b7910d78))
* **vcl-tabs:** resolve double selection and NG0100 change detection error ([7154be9](https://github.com/vcl/ng-vcl/commit/7154be94493ad2af3ff225fe9d215df6dc724d5e))


### Features

* **navigation:** add header to navigation ([918dc10](https://github.com/vcl/ng-vcl/commit/918dc10ff12e3a434694f5c2e918cf0013e6553f))
## [3.4.3](https://github.com/vcl/ng-vcl/compare/v3.4.1...v3.4.3) (2025-11-28)


### Bug Fixes

* align TS/Angular setup with bundler and new ngx-markdown API ([d88adf5](https://github.com/vcl/ng-vcl/commit/d88adf56b7c60db230eb04c5c9d55f844ae446be))
* import missing components in libs ([77bc936](https://github.com/vcl/ng-vcl/commit/77bc936914a2cdc82fb466bd311a24d3f0484a46))



## [3.4.2](https://github.com/vcl/ng-vcl/compare/v3.4.1...v3.4.2) (2025-11-28)


### Bug Fixes

* align TS/Angular setup with bundler and new ngx-markdown API ([d88adf5](https://github.com/vcl/ng-vcl/commit/d88adf56b7c60db230eb04c5c9d55f844ae446be))



# [3.4.0](https://github.com/vcl/ng-vcl/compare/v3.2.1...v3.4.0) (2025-10-25)


### Bug Fixes

* **build:** resolve failure due to missing entry point exports ([4602de4](https://github.com/vcl/ng-vcl/commit/4602de4dd25cfec41a7667118bd0051ba32f379e))
* **notifier:** breaking Portal injector class ([6926eca](https://github.com/vcl/ng-vcl/commit/6926eca1af7a198271d4985cfd38dfafe1468844))
* **notifier:** mark for changes on closing state ([2d04a08](https://github.com/vcl/ng-vcl/commit/2d04a083cb8a529e8467fdd43cb9092b834db73d))
* **spinner:** vcl-button to spinner ([171065f](https://github.com/vcl/ng-vcl/commit/171065fa516b4d4b368c2da6c7b902d7302e8403))



# [3.3.0](https://github.com/vcl/ng-vcl/compare/v3.2.1...v3.3.0) (2025-06-06)


### Bug Fixes

* **notifier:** breaking Portal injector class ([6926eca](https://github.com/vcl/ng-vcl/commit/6926eca1af7a198271d4985cfd38dfafe1468844))
* **notifier:** mark for changes on closing state ([2d04a08](https://github.com/vcl/ng-vcl/commit/2d04a083cb8a529e8467fdd43cb9092b834db73d))



## [3.2.1](https://github.com/vcl/ng-vcl/compare/v3.2.0...v3.2.1) (2024-12-18)


### Features

* **gallery:** add selected image click output ([3ac5074](https://github.com/vcl/ng-vcl/commit/3ac50746820d76f795edb22ca8b393c161f0f8ef))
* **gallery:** implement hideAndShowButtonsOnHover from vcl ([7f572e7](https://github.com/vcl/ng-vcl/commit/7f572e7c2e269fac52fc0d5f76b9674a3a640be3))



# [3.2.0](https://github.com/vcl/ng-vcl/compare/v3.1.2...v3.2.0) (2024-12-11)


### Features

* **button:** replace icons in the button group demo ([f1af580](https://github.com/vcl/ng-vcl/commit/f1af5800ec217538fbb9556b4786a81b4c9b37a2))
* **forms:** replace icons in the forms demo page ([c0de267](https://github.com/vcl/ng-vcl/commit/c0de267861fb0e35feb3080afdfe86da34ce5b97))
* **icogram:** replace icons in the icogram ([88b65c5](https://github.com/vcl/ng-vcl/commit/88b65c5ec527627c209b884b8a5af5d06eb910d8))
* **icon:** replace icons ([7071e72](https://github.com/vcl/ng-vcl/commit/7071e72919e8bd58fb61c9f7ab30700a98dd1157))
* **icon:** replace several icons ([330dbd7](https://github.com/vcl/ng-vcl/commit/330dbd7cded89d03b3691722472ff68aa574dbb0))
* **navigation:** replace icons in the navigation page ([03a0529](https://github.com/vcl/ng-vcl/commit/03a0529fc72b95ffefb4e75883ed56a2e90ad8b3))
* use the vcl resolver to resolve icons ([451e746](https://github.com/vcl/ng-vcl/commit/451e7466cd757cde0893ab2dd8d863072fcb969d))



## <small>3.1.2 (2024-09-24)</small>




## <small>3.1.1 (2024-09-24)</small>

* chore: refactor button and select component ([f4ae5e0](https://github.com/vcl/ng-vcl/commit/f4ae5e0))
* chore: upgrade deps ([5633346](https://github.com/vcl/ng-vcl/commit/5633346))



## 3.1.0 (2024-07-16)

* fix(nag-layer): remove excess host width ([ea25aba](https://github.com/vcl/ng-vcl/commit/ea25aba))
* chore: update all packages ([40a6f04](https://github.com/vcl/ng-vcl/commit/40a6f04))
* chore: update to ng 18 ([5c9de8b](https://github.com/vcl/ng-vcl/commit/5c9de8b))
* chore: update vcl ([51f19df](https://github.com/vcl/ng-vcl/commit/51f19df))
* chroe: update cdk ([7881f15](https://github.com/vcl/ng-vcl/commit/7881f15))



## [3.0.10](https://github.com/vcl/ng-vcl/compare/v3.0.9...v3.0.10) (2024-07-05)


### Bug Fixes

* **select-field:** second position of flexible connected overlay ([5c55982](https://github.com/vcl/ng-vcl/commit/5c55982df28eba6964d8eebd15506a31c6c5e358))



## [3.0.9](https://github.com/vcl/ng-vcl/compare/v3.0.8...v3.0.9) (2024-07-04)


### Bug Fixes

* add visual update to datepicker demp page ([83e4db3](https://github.com/vcl/ng-vcl/commit/83e4db35ca065623e9328772b1b4cde74cfb477d))
* expose a setParser method on dateAdapter class ([2bc28a2](https://github.com/vcl/ng-vcl/commit/2bc28a27c8aa4a902ed9750e2bae9834cc58ba2a))
* position for actions buttons for popover demo layer ([5f01219](https://github.com/vcl/ng-vcl/commit/5f01219e963c7e4431a2a4b4f16d728f1bc9b283))



## [3.0.8](https://github.com/vcl/ng-vcl/compare/v3.0.7...v3.0.8) (2024-04-03)



## [3.0.7](https://github.com/vcl/ng-vcl/compare/v2.6.2...v3.0.7) (2024-04-03)


### Bug Fixes

* added subsink peer dependencie ([793aeb8](https://github.com/vcl/ng-vcl/commit/793aeb82c4803bc128d565663599b1620fb00d5f))
* markdown table ([7a3066a](https://github.com/vcl/ng-vcl/commit/7a3066a8811146c1e1633883471861eeff849aab))
* markdown table format ([06a6654](https://github.com/vcl/ng-vcl/commit/06a66545c7bad3481e6d6f33f09a23451443687c))
* TData type parameter can only be a type that extends or is assignable to LayerData ([33b6a99](https://github.com/vcl/ng-vcl/commit/33b6a996b98e1676176eb6beaec1eebd18e74f94))
* zone.js legacy deep import ([90208d4](https://github.com/vcl/ng-vcl/commit/90208d444cdaf2ca8e0239247ab728331040fd0c))



## [3.0.6](https://github.com/vcl/ng-vcl/compare/v3.0.5...v3.0.6) (2023-11-04)

- Upgraded Angular version from 16.2.1 to 16.2.12.
- Upgraded packages minor versions.

## [3.0.5](https://github.com/vcl/ng-vcl/compare/v2.6.3...v3.0.5) (2023-08-19)

- Upgraded Angular version from v16.1.3 to 16.2.1.
- markdown table ([7a3066a](https://github.com/vcl/ng-vcl/commit/7a3066a8811146c1e1633883471861eeff849aab))

## [3.0.4](https://github.com/vcl/ng-vcl/compare/v3.0.3...v3.0.4) (2023-08-19)

## [3.0.3](https://github.com/vcl/ng-vcl/compare/v3.0.2...v3.0.3) (2023-07-18)

## [3.0.2](https://github.com/vcl/ng-vcl/compare/v3.0.1...v3.0.2) (2023-07-17)

## [3.0.1](https://github.com/vcl/ng-vcl/compare/v3.0.0...v3.0.1) (2023-07-13)

## [3.0.0](https://github.com/vcl/ng-vcl/compare/v2.6.5...v3.0.0) (2023-07-05)

- Upgraded Angular version from v15.2.9 to v16.1.3.

## [2.6.5](https://github.com/vcl/ng-vcl/compare/v2.6.4...v2.6.5) (2023-07-04)

## [2.6.4](https://github.com/vcl/ng-vcl/compare/v2.6.3...v2.6.4) (2023-07-03)

## [2.6.3](https://github.com/vcl/ng-vcl/compare/v2.5.0...v2.6.3) (2023-06-23)

### Bug Fixes

- Upgraded Angular version from v15.1.5 to v15.2.9, providing enhanced performance and stability.
- Improved typings for better code completion and type checking, ensuring a smoother development experience.

* TData type parameter can only be a type that extends or is assignable to LayerData ([33b6a99](https://github.com/vcl/ng-vcl/commit/33b6a996b98e1676176eb6beaec1eebd18e74f94))

## [2.6.2](https://github.com/vcl/ng-vcl/compare/v2.6.1...v2.6.2) (2023-02-21)

## [2.6.1](https://github.com/vcl/ng-vcl/compare/v2.6.0...v2.6.1) (2023-02-21)

# [2.6.0](https://github.com/vcl/ng-vcl/compare/v2.4.0...v2.6.0) (2022-11-25)

# [2.5.0](https://github.com/vcl/ng-vcl/compare/v2.3.11...v2.5.0) (2022-11-24)

### Bug Fixes

- ability to change date format on date-picker ([4f158ee](https://github.com/vcl/ng-vcl/commit/4f158ee3ccd35c14e7d49db5acee18409ff7ecd4))
- remove binding for disabled flip-switch ([d78023e](https://github.com/vcl/ng-vcl/commit/d78023ef0d609be24cb846e3dad3365676ba0d7a))
- searching functionality on ng-vcl demo page ([cee5962](https://github.com/vcl/ng-vcl/commit/cee59620095dd000f803aeb2527fd8f4b1f6ed57))
- **select:** fix select styling ([66911ba](https://github.com/vcl/ng-vcl/commit/66911ba29e5d6a28917d5605efba123911f36a42))
- **vcl-data-list:** none mode to remove item iteraction ([14bc3ac](https://github.com/vcl/ng-vcl/commit/14bc3acd2f984f9de98a2464f75e17f6963fd31a))

### Features

- add rounded modifier attribute to flipswitch component ([f6612b5](https://github.com/vcl/ng-vcl/commit/f6612b57fa6699ad94518be97478afbe127e260e))
- ng 14.2 upgrade ([2f49535](https://github.com/vcl/ng-vcl/commit/2f49535734e97d93cdede9aa5184046597579dc5))

# [2.5.0](https://github.com/vcl/ng-vcl/compare/v2.3.11...v2.5.0) (2022-11-24)

### Bug Fixes

- ability to change date format on date-picker ([4f158ee](https://github.com/vcl/ng-vcl/commit/4f158ee3ccd35c14e7d49db5acee18409ff7ecd4))
- remove binding for disabled flip-switch ([d78023e](https://github.com/vcl/ng-vcl/commit/d78023ef0d609be24cb846e3dad3365676ba0d7a))
- searching functionality on ng-vcl demo page ([cee5962](https://github.com/vcl/ng-vcl/commit/cee59620095dd000f803aeb2527fd8f4b1f6ed57))
- **select:** fix select styling ([66911ba](https://github.com/vcl/ng-vcl/commit/66911ba29e5d6a28917d5605efba123911f36a42))
- **vcl-data-list:** none mode to remove item iteraction ([14bc3ac](https://github.com/vcl/ng-vcl/commit/14bc3acd2f984f9de98a2464f75e17f6963fd31a))

### Features

- add rounded modifier attribute to flipswitch component ([f6612b5](https://github.com/vcl/ng-vcl/commit/f6612b57fa6699ad94518be97478afbe127e260e))
- ng 14.2 upgrade ([2f49535](https://github.com/vcl/ng-vcl/commit/2f49535734e97d93cdede9aa5184046597579dc5))

# [2.4.0](https://github.com/vcl/ng-vcl/compare/v2.3.13...v2.4.0) (2022-09-01)

### Bug Fixes

- **vcl-data-list:** none mode to remove item iteraction ([14bc3ac](https://github.com/vcl/ng-vcl/commit/14bc3acd2f984f9de98a2464f75e17f6963fd31a))

### Features

- ng 14.2 upgrade ([2f49535](https://github.com/vcl/ng-vcl/commit/2f49535734e97d93cdede9aa5184046597579dc5))

## [2.3.13](https://github.com/vcl/ng-vcl/compare/v2.3.11...v2.3.13) (2022-08-23)

### Bug Fixes

- ability to change date format on date-picker ([4f158ee](https://github.com/vcl/ng-vcl/commit/4f158ee3ccd35c14e7d49db5acee18409ff7ecd4))
- remove binding for disabled flip-switch ([d78023e](https://github.com/vcl/ng-vcl/commit/d78023ef0d609be24cb846e3dad3365676ba0d7a))
- searching functionality on ng-vcl demo page ([cee5962](https://github.com/vcl/ng-vcl/commit/cee59620095dd000f803aeb2527fd8f4b1f6ed57))
- **select:** fix select styling ([66911ba](https://github.com/vcl/ng-vcl/commit/66911ba29e5d6a28917d5605efba123911f36a42))

### Features

- add rounded modifier attribute to flipswitch component ([f6612b5](https://github.com/vcl/ng-vcl/commit/f6612b57fa6699ad94518be97478afbe127e260e))

## [2.3.12](https://github.com/vcl/ng-vcl/compare/v2.3.11...v2.3.12) (2022-08-02)

### Bug Fixes

- **select:** fix select styling ([66911ba](https://github.com/vcl/ng-vcl/commit/66911ba29e5d6a28917d5605efba123911f36a42))

## [2.3.11](https://github.com/vcl/ng-vcl/compare/v2.3.10...v2.3.11) (2022-08-01)

### Bug Fixes

- add bindings value to checkbox demo page ([080b149](https://github.com/vcl/ng-vcl/commit/080b14924aa984eb2a70305dfd35b88ff8dc5800))
- add vclAppend to the input-field's ng-content ([999ac93](https://github.com/vcl/ng-vcl/commit/999ac93120f4afe9f3c91a403cfb5317758e19f7))
- **demo:** add a separate binding for email on the input page ([983d1b8](https://github.com/vcl/ng-vcl/commit/983d1b8fd679aabc862a30df2242a4fbe1bc86ec))
- **embedded-label:** inline label-offset-x to input ([2d8bada](https://github.com/vcl/ng-vcl/commit/2d8badaa4513c3247199483181cf0448b502e6ca))
- **embedded-label:** inline label-offset-x to input ([5a11b0b](https://github.com/vcl/ng-vcl/commit/5a11b0bba3d9281e1399697f6170177605bd8fca))
- update the embedded label when input's focus value toggles ([c975698](https://github.com/vcl/ng-vcl/commit/c975698635126949fe26051c2a595d33b81b972d))
- utilize the vcl-input-field on the vcl-select ([7d8fc9b](https://github.com/vcl/ng-vcl/commit/7d8fc9b6a61bf155fc3b0c2b1e77072126a710e3))
- **vcl-date-picker:** fix off click triggering when changing years ([363128b](https://github.com/vcl/ng-vcl/commit/363128b007f5739bac5d0f19894f66ca45659957))
- **vcl-date-picker:** remove vclOffClick that hinders selection in data picker ([e6b3815](https://github.com/vcl/ng-vcl/commit/e6b38151e46a2e9d4450632586baa3701c7a3578))

## [2.3.10](https://github.com/vcl/ng-vcl/compare/v2.3.9...v2.3.10) (2022-07-15)

### Bug Fixes

- **select:** propagate clear event ([4109309](https://github.com/vcl/ng-vcl/commit/4109309a538fd588544233369e40739eb9305ad5))

## [2.3.9](https://github.com/vcl/ng-vcl/compare/v2.3.8...v2.3.9) (2022-07-14)

### Features

- **select:** add hidden search value ([4c57fa4](https://github.com/vcl/ng-vcl/commit/4c57fa42fe51ebef56d90b3a1dbb0a8fd3c66a7f))

## [2.3.8](https://github.com/vcl/ng-vcl/compare/v2.3.7...v2.3.8) (2022-07-14)

### Bug Fixes

- **jss:** add clearable and searchvalue support to select ([af58c12](https://github.com/vcl/ng-vcl/commit/af58c1232da3f747f22a64241270f9b7ffb106d3))

## [2.3.7](https://github.com/vcl/ng-vcl/compare/v2.3.6...v2.3.7) (2022-07-13)

### Bug Fixes

- **select:** hide clear button if no value is selected ([8f14001](https://github.com/vcl/ng-vcl/commit/8f14001fa8655a534bd5b95439897cedb9426b7d))

## [2.3.6](https://github.com/vcl/ng-vcl/compare/v2.3.5...v2.3.6) (2022-07-12)

### Features

- **select-list:** search by value optionally ([2429ad7](https://github.com/vcl/ng-vcl/commit/2429ad7937e974ec350626283aea326a9c8d678f))

## [2.3.5](https://github.com/vcl/ng-vcl/compare/v2.3.4...v2.3.5) (2022-07-07)

### Bug Fixes

- disable clear button on select when input disabled ([31df549](https://github.com/vcl/ng-vcl/commit/31df5493e64e9dc4832d90a0170042d3a00aed83))

## [2.3.4](https://github.com/vcl/ng-vcl/compare/v2.3.2...v2.3.4) (2022-07-04)

### Features

- add clearable selection ([a206c50](https://github.com/vcl/ng-vcl/commit/a206c505f26dbb5746e506a10038012cf96ed423))

## [2.3.3](https://github.com/vcl/ng-vcl/compare/v2.3.2...v2.3.3) (2022-06-23)

## [2.3.2](https://github.com/vcl/ng-vcl/compare/v2.3.0...v2.3.2) (2022-04-28)

### Bug Fixes

- error state of input visually reflected ([0a62cb9](https://github.com/vcl/ng-vcl/commit/0a62cb9794313a7bea7d53ee15c2cce879c1795e))
- no need to set a button in a select disabled when parent select is disabled ([8927d98](https://github.com/vcl/ng-vcl/commit/8927d98a5d9d394fab06dcd705b94a5eb88ea835))
- radio button highlighting ([d2018b4](https://github.com/vcl/ng-vcl/commit/d2018b4ddc33ec1eb1656a265e6484eead47f12a))
- replace backdrops with offclick ([cf4afa7](https://github.com/vcl/ng-vcl/commit/cf4afa7d2e8e8424b9ea0dcacccc6620445284ac))
- **select-list:** fix build error ([c6fe5bc](https://github.com/vcl/ng-vcl/commit/c6fe5bc1efefea14a96766978cb90d65e3fb7f66))
- **sellect:** make sure the first selected item is visible when scrolling is in play ([99d1c96](https://github.com/vcl/ng-vcl/commit/99d1c96d567170eead531a1049a7621adf134ca2))

## [2.3.1](https://github.com/vcl/ng-vcl/compare/v2.3.0...v2.3.1) (2022-04-24)

### Bug Fixes

- error state of input visually reflected ([0a62cb9](https://github.com/vcl/ng-vcl/commit/0a62cb9794313a7bea7d53ee15c2cce879c1795e))
- radio button highlighting ([d2018b4](https://github.com/vcl/ng-vcl/commit/d2018b4ddc33ec1eb1656a265e6484eead47f12a))

# [2.3.0](https://github.com/vcl/ng-vcl/compare/v2.2.3...v2.3.0) (2022-04-19)

### Features

- **jss-form:** add initial values input ([d3c0994](https://github.com/vcl/ng-vcl/commit/d3c0994f116095576ed58da2047889eaaf19f37f))

## [2.2.3](https://github.com/vcl/ng-vcl/compare/v2.2.0...v2.2.3) (2022-04-19)

### Bug Fixes

- Date parsing and formatting in date adapter ([db5e2c1](https://github.com/vcl/ng-vcl/commit/db5e2c15ad20e7e650a3f8555db861172520a60e))
- remove debug code ([fe5cf5c](https://github.com/vcl/ng-vcl/commit/fe5cf5c2e859f932f98f5e9b273c3665660f6fd5))
- **select-list:** emit update on value change ([d1df241](https://github.com/vcl/ng-vcl/commit/d1df241d041c80a5a98ec290a93cb389bb8d311e))
- spinner ([42baa19](https://github.com/vcl/ng-vcl/commit/42baa190670062e197819a3906d4ac47eab8d209))
- trim white space induced gap in labels of select ([3883cda](https://github.com/vcl/ng-vcl/commit/3883cda1c967c10818dadc167cd7d556a0ecc641))

## [2.2.2](https://github.com/vcl/ng-vcl/compare/v2.2.1...v2.2.2) (2022-04-15)

### Bug Fixes

- remove debug code ([fe5cf5c](https://github.com/vcl/ng-vcl/commit/fe5cf5c2e859f932f98f5e9b273c3665660f6fd5))

## [2.2.1](https://github.com/vcl/ng-vcl/compare/v2.2.0...v2.2.1) (2022-04-14)

### Bug Fixes

- Date parsing and formatting in date adapter ([db5e2c1](https://github.com/vcl/ng-vcl/commit/db5e2c15ad20e7e650a3f8555db861172520a60e))
- spinner ([42baa19](https://github.com/vcl/ng-vcl/commit/42baa190670062e197819a3906d4ac47eab8d209))
- trim white space induced gap in labels of select ([3883cda](https://github.com/vcl/ng-vcl/commit/3883cda1c967c10818dadc167cd7d556a0ecc641))

# [2.2.0](https://github.com/vcl/ng-vcl/compare/v2.1.17...v2.2.0) (2022-04-05)

### Bug Fixes

- month picker ([f8af278](https://github.com/vcl/ng-vcl/commit/f8af2784c19d31f7372e1177fc9cd91207b4a1c4))

## [2.1.17](https://github.com/vcl/ng-vcl/compare/v2.1.16...v2.1.17) (2022-03-30)

### Bug Fixes

- add data to jss select ([35773eb](https://github.com/vcl/ng-vcl/commit/35773eb03cb442ed39acceb3fdc0261cd084c186))

## [2.1.16](https://github.com/vcl/ng-vcl/compare/v2.1.15...v2.1.16) (2022-03-30)

### Bug Fixes

- correct keyboard input, scrolling into view, empty handler ([d3710c2](https://github.com/vcl/ng-vcl/commit/d3710c2e40a5697e0e4ce844c05130e3da0cd731))

## [2.1.15](https://github.com/vcl/ng-vcl/compare/v2.1.14...v2.1.15) (2022-03-29)

### Bug Fixes

- disable inputs correctly in jss ([f5854b1](https://github.com/vcl/ng-vcl/commit/f5854b11a73a660ece90900d385ab4412d2516cf))

## [2.1.14](https://github.com/vcl/ng-vcl/compare/v2.1.13...v2.1.14) (2022-03-25)

### Features

- output search value from select ([385fe65](https://github.com/vcl/ng-vcl/commit/385fe6510586905c03fc538ae4d305294fd21ada))

## [2.1.13](https://github.com/vcl/ng-vcl/compare/v2.1.12...v2.1.13) (2022-03-22)

### Bug Fixes

- limit select dropdown height ([c351ab7](https://github.com/vcl/ng-vcl/commit/c351ab796e718921569ed6626a4a14b29478553b))

### Features

- refactor data picker name (breaking) ([7f43b2d](https://github.com/vcl/ng-vcl/commit/7f43b2df8581df14c34a2356b9395dadba2fad02))
- use localized month names for month picker ([4bd4412](https://github.com/vcl/ng-vcl/commit/4bd4412069093aa30cdd64f701b3665d861e851a))

## [2.1.12](https://github.com/vcl/ng-vcl/compare/v2.1.11...v2.1.12) (2022-03-21)

### Bug Fixes

- add search field to JSS select ([ee20752](https://github.com/vcl/ng-vcl/commit/ee2075251a081fc9e8ecfa6e0cfbd043350b28ce))

## [2.1.11](https://github.com/vcl/ng-vcl/compare/v2.1.10...v2.1.11) (2022-03-21)

### Bug Fixes

- bump rxjs version ([0532b57](https://github.com/vcl/ng-vcl/commit/0532b574de8df94efe88830e95addbecc692b8ad))

## [2.1.10](https://github.com/vcl/ng-vcl/compare/v2.0.1...v2.1.10) (2022-03-21)

### Bug Fixes

- **alert:** prefill input with provided value if exists ([c7452fc](https://github.com/vcl/ng-vcl/commit/c7452fc59774e4ac22e3127925680db83036529b))
- **button:** fix vclPrepend and vclAppend for icogram ([792a86b](https://github.com/vcl/ng-vcl/commit/792a86b0745ac3deeae05177ab12177b8a344986))
- fix build for ng 13 ([991ea8a](https://github.com/vcl/ng-vcl/commit/991ea8a5941bab69df5e946361764ce4b6654d20))
- ts errors ([fdc20b6](https://github.com/vcl/ng-vcl/commit/fdc20b63bf90ce977f9441eb5fd1b08698887afa))

### Features

- add search capability to select and select-list ([7e67972](https://github.com/vcl/ng-vcl/commit/7e67972ae6eeb9ce8f3213e41da7a6f97d19e0ce))
- angular 12 ([4985e85](https://github.com/vcl/ng-vcl/commit/4985e856e4bfe047e4a93f2773afd440bb715662))

## [2.1.9](https://github.com/vcl/ng-vcl/compare/v2.0.2...v2.1.9) (2022-02-28)

### Bug Fixes

- **alert:** prefill input with provided value if exists ([c7452fc](https://github.com/vcl/ng-vcl/commit/c7452fc59774e4ac22e3127925680db83036529b))
- **button:** fix vclPrepend and vclAppend for icogram ([792a86b](https://github.com/vcl/ng-vcl/commit/792a86b0745ac3deeae05177ab12177b8a344986))
- fix build for ng 13 ([991ea8a](https://github.com/vcl/ng-vcl/commit/991ea8a5941bab69df5e946361764ce4b6654d20))
- ts errors ([fdc20b6](https://github.com/vcl/ng-vcl/commit/fdc20b63bf90ce977f9441eb5fd1b08698887afa))

### Features

- angular 12 ([4985e85](https://github.com/vcl/ng-vcl/commit/4985e856e4bfe047e4a93f2773afd440bb715662))

## [2.1.8](https://github.com/vcl/ng-vcl/compare/v2.0.2...v2.1.8) (2022-02-07)

### Bug Fixes

- **alert:** prefill input with provided value if exists ([c7452fc](https://github.com/vcl/ng-vcl/commit/c7452fc59774e4ac22e3127925680db83036529b))
- **button:** fix vclPrepend and vclAppend for icogram ([792a86b](https://github.com/vcl/ng-vcl/commit/792a86b0745ac3deeae05177ab12177b8a344986))
- fix build for ng 13 ([991ea8a](https://github.com/vcl/ng-vcl/commit/991ea8a5941bab69df5e946361764ce4b6654d20))
- ts errors ([fdc20b6](https://github.com/vcl/ng-vcl/commit/fdc20b63bf90ce977f9441eb5fd1b08698887afa))

### Features

- angular 12 ([4985e85](https://github.com/vcl/ng-vcl/commit/4985e856e4bfe047e4a93f2773afd440bb715662))

## [2.1.8](https://github.com/vcl/ng-vcl/compare/v2.0.2...v2.1.8) (2022-02-07)

### Bug Fixes

- **alert:** prefill input with provided value if exists ([c7452fc](https://github.com/vcl/ng-vcl/commit/c7452fc59774e4ac22e3127925680db83036529b))
- **button:** fix vclPrepend and vclAppend for icogram ([792a86b](https://github.com/vcl/ng-vcl/commit/792a86b0745ac3deeae05177ab12177b8a344986))
- fix build for ng 13 ([991ea8a](https://github.com/vcl/ng-vcl/commit/991ea8a5941bab69df5e946361764ce4b6654d20))
- ts errors ([fdc20b6](https://github.com/vcl/ng-vcl/commit/fdc20b63bf90ce977f9441eb5fd1b08698887afa))
- use ivy compiler fully ([0fe50b2](https://github.com/vcl/ng-vcl/commit/0fe50b250cf2508ec80bf57e44ae862b458dee65))

### Features

- angular 12 ([4985e85](https://github.com/vcl/ng-vcl/commit/4985e856e4bfe047e4a93f2773afd440bb715662))

## [2.1.6](https://github.com/vcl/ng-vcl/compare/v2.0.2...v2.1.6) (2022-02-06)

### Bug Fixes

- **alert:** prefill input with provided value if exists ([c7452fc](https://github.com/vcl/ng-vcl/commit/c7452fc59774e4ac22e3127925680db83036529b))
- **button:** fix vclPrepend and vclAppend for icogram ([792a86b](https://github.com/vcl/ng-vcl/commit/792a86b0745ac3deeae05177ab12177b8a344986))
- fix build for ng 13 ([991ea8a](https://github.com/vcl/ng-vcl/commit/991ea8a5941bab69df5e946361764ce4b6654d20))
- ts errors ([fdc20b6](https://github.com/vcl/ng-vcl/commit/fdc20b63bf90ce977f9441eb5fd1b08698887afa))

### Features

- angular 12 ([4985e85](https://github.com/vcl/ng-vcl/commit/4985e856e4bfe047e4a93f2773afd440bb715662))

# [2.1.0](https://github.com/vcl/ng-vcl/compare/v2.0.2...v2.1.0) (2021-08-27)

### Bug Fixes

- **alert:** prefill input with provided value if exists ([c7452fc](https://github.com/vcl/ng-vcl/commit/c7452fc59774e4ac22e3127925680db83036529b))

### Features

- angular 12 ([4985e85](https://github.com/vcl/ng-vcl/commit/4985e856e4bfe047e4a93f2773afd440bb715662))

## [2.0.4](https://github.com/vcl/ng-vcl/compare/v2.0.2...v2.0.4) (2021-08-27)

### Bug Fixes

- **alert:** prefill input with provided value if exists ([c7452fc](https://github.com/vcl/ng-vcl/commit/c7452fc59774e4ac22e3127925680db83036529b))

## [2.0.4](https://github.com/vcl/ng-vcl/compare/v2.0.1...v2.0.3) (2021-04-20)

### Bug Fixes

- **alert:** prefill input with provided value if exists ([c7452fc](https://github.com/vcl/ng-vcl/commit/c7452fc59774e4ac22e3127925680db83036529b))

### BREAKING CHANGES

- Upgrading dependency angular from 10 to 11.

## [2.0.3](https://github.com/Vilsol/ng-vcl/compare/v2.0.1...v2.0.3) (2021-03-04)

### Bug Fixes

- **alert:** prefill input with provided value if exists ([c7452fc](https://github.com/Vilsol/ng-vcl/commit/c7452fc59774e4ac22e3127925680db83036529b))

## [2.0.1](https://github.com/vcl/ng-vcl/compare/v2.0.0...v2.0.1) (2020-10-29)

### Bug Fixes

- **jss-form:** remove redundant field type props ([35cf059](https://github.com/vcl/ng-vcl/commit/35cf05988937096070267f64002bd40d9423e03c))

# [2.0.0](https://github.com/vcl/ng-vcl/compare/v2.0.0-alpha.3...v2.0.0) (2020-08-20)

### Bug Fixes

- **jss-form:** add fieldset bottom margin ([e08354c](https://github.com/vcl/ng-vcl/commit/e08354c2f1360d7f0276d2a352f8ef03ca672940))
- **jss-form:** fix objects not removed from array ([56d59e4](https://github.com/vcl/ng-vcl/commit/56d59e44dd9ebcd3082722cf23428f4f48352a47))

### Bug Fixes

- misc display style fixes ([8ce08a3](https://github.com/vcl/ng-vcl/commit/8ce08a34e342f4fc6a9cfbe366415e5c2f64f21f))
- **form-control-group/jss-form:** fixes and optimizations ([2dabdb9](https://github.com/vcl/ng-vcl/commit/2dabdb97494dc4f32bf7da3d180ccac9fb9d9556))
- **jss-form:** fix hint content projection ([1cc884c](https://github.com/vcl/ng-vcl/commit/1cc884cce5afa5e8ca62cd53d631c9fc50bf05dd))
- **panel:** fix padding ([c40f1b0](https://github.com/vcl/ng-vcl/commit/c40f1b034a43e75eb16f7b2441fc9bcf79647a9a))
- misc fixes and optimizations ([e9f98fb](https://github.com/vcl/ng-vcl/commit/e9f98fb82ae8bdff8aa2d80ec0862c9624bb76c2))
- **password-input:** remove tabindex ([f2b0ccd](https://github.com/vcl/ng-vcl/commit/f2b0ccdb220d4ed34c39ec9201c7b1e43444c20a))
- **token-input:** misc fixes ([e25eb91](https://github.com/vcl/ng-vcl/commit/e25eb9145e3eb708bac68b78004b096dee36dbf4))

### Features

- **dataadapter:** add pattern helper ([a56bbf8](https://github.com/vcl/ng-vcl/commit/a56bbf8b621c20f056bfacd7547e015f0c517173))

### Code Refactoring

- **button:** implement button square mode as option ([f3e6ebe](https://github.com/vcl/ng-vcl/commit/f3e6ebe92359b5bf957e6192924a0e14b791f0e5))
- **input:** add input-field component

### BREAKING CHANGES

- **input:** Updated to VCL 2. `input` and `textarea` elements require a `vcl-input-field` wrapper component. Check docs for more information.
- **popover:** Replaced `vcl-popover` component with `vclPopover` template directive
- **layer:** Replaced `vcl-layer` component with `vclLayer` template directive
- **embedded-input-group:** Removed. Use `input-field` instead.
- **material-design-inputs:** Removed
- **checkbox:** Updated to VCL 2. Check docs for more information.
- **radio-button:** Updated to VCL 2. Check docs for more information.
- **button:** `vcl-square-button` is removed. Use square option instead. Example: `<button
vcl-button square>...</button>`
- ng-vcl 2.0.0+ requires VCL 2.0.0+

# [1.1.0](https://github.com/vcl/ng-vcl/compare/v1.0.1...v1.1.0) (2020-04-08)

### Features

- **data-list:** add data-list component ([0d4a870](https://github.com/vcl/ng-vcl/commit/0d4a870b46820abfa28a55672908afa3f5ebea36))

## [1.0.1](https://github.com/vcl/ng-vcl/compare/v1.0.0...v1.0.1) (2020-03-25)

# [1.0.0](https://github.com/vcl/ng-vcl/compare/v0.10.0...v1.0.0) (2020-02-11)

### Code Refactoring

- move repository to [@vcl](https://github.com/vcl) org ([7cb2c54](https://github.com/vcl/ng-vcl/commit/7cb2c54c6b844977cda94d39b4a30f8cfa981371))
- update to vcl 1.0.0 and angular 9 ([edf7a02](https://github.com/vcl/ng-vcl/commit/edf7a02633c530c3176fee004bd04b08bbcbab50))
- **table:** remove table ([64961ba](https://github.com/vcl/ng-vcl/commit/64961baccbd686925995f6e4d6bad80cebec17e1))
- migrate to VCL 0.7 ([c4a7bc0](https://github.com/vcl/ng-vcl/commit/c4a7bc0003b8b3b05fd8b8f7db0f896e9562a064))
- remove deprecated month-picker and date-picker ([a006339](https://github.com/vcl/ng-vcl/commit/a00633956cc94418ceb7d0914e161f033f377fb4))

### Features

- **breakpoints:** add breakpoints module ([48d0bb0](https://github.com/vcl/ng-vcl/commit/48d0bb04550ec6fc0d6be57c4df1c45004d3e526))

### BREAKING CHANGES

- ng-vcl was moved to the `@vcl` namespace. Use `@vcl/ng-vcl` instead of
  `@ng-vcl/ng-vcl`.
- VCL 1.0.0+ and angular 9+ are required.
- **table:** Removed table. Use native VCL table instead.
- Removed deprecated month-picker and date-picker. Use calendar instead.

# [1.0.0-beta.5](https://github.com/vcl/ng-vcl/compare/v0.10.0...v1.0.0-beta.5) (2020-02-03)

### Bug Fixes

- **material-design-inputs:** add missing registerInput calls ([d36f515](https://github.com/vcl/ng-vcl/commit/d36f515d2a85d16aadbf1459fdc3746124e8ef97))

# [1.0.0-beta.4](https://github.com/vcl/ng-vcl/compare/v0.10.0...v1.0.0-beta.4) (2020-01-28)

### Code Refactoring

- move repository to [@vcl](https://github.com/vcl) org ([7cb2c54](https://github.com/vcl/ng-vcl/commit/7cb2c54c6b844977cda94d39b4a30f8cfa981371))

### BREAKING CHANGES

- ng-vcl was moved to the `@vcl` namespace. Use `@vcl/ng-vcl` instead of
  `@ng-vcl/ng-vcl`.

# [1.0.0-beta.1](https://github.com/ng-vcl/ng-vcl/compare/v0.10.0...v1.0.0-beta.1) (2020-01-24)

### Bug Fixes

- ivy compatibility fixes ([77f85cb](https://github.com/ng-vcl/ng-vcl/commit/77f85cbe14131669c42e9d569ad6500cf4ecef43))

### Code Refactoring

- update to vcl 1.0.0 and angular 9 ([edf7a02](https://github.com/ng-vcl/ng-vcl/commit/edf7a02633c530c3176fee004bd04b08bbcbab50))

### BREAKING CHANGES

- VCL 1.0.0+ and angular 9+ are required.

# [0.11.0-alpha.5](https://github.com/ng-vcl/ng-vcl/compare/v0.10.0...v0.11.0-alpha.5) (2020-01-13)

### Bug Fixes

- **jss-form:** fixes dead code elimination issue on optimized builds ([4b9f3ff](https://github.com/ng-vcl/ng-vcl/commit/4b9f3ffe6156d8472cdb8372e553d15a15fcf8de))

# [0.11.0-alpha.4](https://github.com/ng-vcl/ng-vcl/compare/v0.10.0...v0.11.0-alpha.4) (2020-01-10)

### Features

- **breakpoints:** add breakpoints module ([48d0bb0](https://github.com/ng-vcl/ng-vcl/commit/48d0bb04550ec6fc0d6be57c4df1c45004d3e526))

# [0.11.0-alpha.2](https://github.com/ng-vcl/ng-vcl/compare/v0.10.0...v0.11.0-alpha.2) (2020-01-07)

# [0.11.0-alpha.1](https://github.com/ng-vcl/ng-vcl/compare/v0.10.0...v0.11.0-alpha.1) (2019-11-28)

Updated to VCL 0.7. Check BREAKING CHANGES.

### Code Refactoring

- migrate to VCL 0.7 ([c4a7bc0](https://github.com/ng-vcl/ng-vcl/commit/c4a7bc0003b8b3b05fd8b8f7db0f896e9562a064))
- remove deprecated month-picker and date-picker ([a006339](https://github.com/ng-vcl/ng-vcl/commit/a00633956cc94418ceb7d0914e161f033f377fb4))
- **table:** remove table ([64961ba](https://github.com/ng-vcl/ng-vcl/commit/64961baccbd686925995f6e4d6bad80cebec17e1))

### BREAKING CHANGES

- Migrated to VCL 0.7. Check VCL changelog for breaking changes.
- Removed deprecated month-picker and date-picker. Use calendar instead.
- **table:** Removed table. Use native VCL table instead.

# [0.10.0](https://github.com/ng-vcl/ng-vcl/compare/v0.9.1...v0.10.0) (2019-09-03)

### Bug Fixes

- **slider:** fix/optimize click behavior ([0e714a9](https://github.com/ng-vcl/ng-vcl/commit/0e714a9))
- **datepicker:** remove bottom margin ([d8d463e](https://github.com/ng-vcl/ng-vcl/commit/d8d463e))
- **select:** do not detect changes if view is destroyed ([3eabb52](https://github.com/ng-vcl/ng-vcl/commit/3eabb52))
- add missing form control group imports ([d42a24e](https://github.com/ng-vcl/ng-vcl/commit/d42a24e))
- **demo:** layer - fix forwardRef() runtime error when targeting es2015 ([26c2c0e](https://github.com/ng-vcl/ng-vcl/commit/26c2c0e))
- **material-design-inputs:** fix input group style ([4aa3429](https://github.com/ng-vcl/ng-vcl/commit/4aa3429))
- **select:** highlight selected item ([8f6823e](https://github.com/ng-vcl/ng-vcl/commit/8f6823e))

### Features

- **drawer:** introduce drawer ([c266363](https://github.com/ng-vcl/ng-vcl/commit/c266363))
- **notifier:** add custom class support ([f02e0ff](https://github.com/ng-vcl/ng-vcl/commit/f02e0ff))
- **datepicker:** add dateModifier support ([4df1965](https://github.com/ng-vcl/ng-vcl/commit/4df1965))
- **month-picker:** deprecate and rename month-picker module ([7336c0d](https://github.com/ng-vcl/ng-vcl/commit/7336c0d))
- **calendar:** add calendar support ([a97ddfb](https://github.com/ng-vcl/ng-vcl/commit/a97ddfb))
- **icon:** add vcl:menu ([1822183](https://github.com/ng-vcl/ng-vcl/commit/1822183))
- **icon:** add vcl:calendar ([687a082](https://github.com/ng-vcl/ng-vcl/commit/687a082))
- **icon:** add vcl:clock ([b9dbf20](https://github.com/ng-vcl/ng-vcl/commit/b9dbf20))
- **input:** allow settings the value via vclInput directive ([e06a9b4](https://github.com/ng-vcl/ng-vcl/commit/e06a9b4))

### BREAKING CHANGES

- Requires VCL ^0.6
- Angular ^8.2.1 required
- **month-picker:** The VCLMonthPickerModule is deprecated and renamed to VCLMonthPickerLegacyModule
- **date-picker:** The VCLDatePickerModule module is deprecated and renamed to
  VCLDatePickerLegacyModule

## [0.9.1](https://github.com/ng-vcl/ng-vcl/compare/v0.9.0...v0.9.1) (2019-07-24)

### Bug Fixes

- **autocomplete:** Do not trigger autocomplete when attached ([a55e3c3](https://github.com/ng-vcl/ng-vcl/commit/a55e3c3))
- **material-design-inputs:** create config in factory. Fixes aot error ([008823c](https://github.com/ng-vcl/ng-vcl/commit/008823c))

### Features

- **material-design-inputs:** Simplify styles, add placeholder face out/in, fixes ([ffcc9db](https://github.com/ng-vcl/ng-vcl/commit/ffcc9db))
- **webpack-helper:** Support multiple global styles ([d446a14](https://github.com/ng-vcl/ng-vcl/commit/d446a14))

# [0.9.0](https://github.com/ng-vcl/ng-vcl/compare/v0.8.0...v0.9.0) (2019-07-05)

### Bug Fixes

- **demo:** fix form-control-group radio buttons ([eadcd7f](https://github.com/ng-vcl/ng-vcl/commit/eadcd7f))
- **demo:** radio button icons ([b16ccb8](https://github.com/ng-vcl/ng-vcl/commit/b16ccb8))
- **offclick:** Move event handler to ngAfterInity ([d9cd634](https://github.com/ng-vcl/ng-vcl/commit/d9cd634))
- **token:** Add flex class to input ([4311ca8](https://github.com/ng-vcl/ng-vcl/commit/4311ca8))
- Update deps ([4b35730](https://github.com/ng-vcl/ng-vcl/commit/4b35730))

### Features

- **form-control-group:** Add materiel design inputs module ([1f4d6ac](https://github.com/ng-vcl/ng-vcl/commit/1f4d6ac))
- **form-control-group:** provide type attribute ([16a22a8](https://github.com/ng-vcl/ng-vcl/commit/16a22a8))
- **icon:** Allow defining icon resolvers on module/component level ([a126bb7](https://github.com/ng-vcl/ng-vcl/commit/a126bb7))
- **popover:** Add support for offclick close and scrollStrategy ([8d8189f](https://github.com/ng-vcl/ng-vcl/commit/8d8189f))

## 0.7.x

Updated to VCL 0.4

## 0.5.x

### Breaking changes

#### ng-vcl

- requires Angular ^6 / rxjs ^6
- removed integrated l10n support
- removed plotly.js & json-editor packages
- embedded-input-group:
  - removed prepButtonIcon/apppButtonIcon properties
  - added ng-content for appended button
- icon:
  - removed svguse/src properties
- link:
  - removed scheme property
- icogram:
  - replaced flexLabel property with vclLayout directive
- badge/label:
  - refactored. Used as directive
- button:
  - extracted features from vcl-button to directives
  - removed busy button
- button-group:
  - removed `selected` property from button
  - renamed `change` event to `selectionChange`
- notifier:
  - removed text parameter from notifier service
- vcl-date-picker:
  - removed 284px height lock

## 0.4.x

### Notes

### Breaking changes

#### ng-vcl

- requires Angular ^5
- select/dropdown/metalist:
  - Removed selected property from items/options. Use value property on vcl-metalist, vcl-dropdown or vcl-select instead.
- token:
  - change event renamed to tokensChange
  - token-input must be used as container with vcl-input
- password-input:
  - Must be used as container with vcl-input
- link:
  - Must be with `a` tag: `<a vcl-link ...>`
- nav:
  - Must be with `nav` tah: `<nav vcl-navigation ...>`
- radio-button:
  - Changed html structure
  - Removed support for labelPosition and changed to iconPosition
- checkbox:
  - Changed html structure
  - Removed support for labelPosition and changed to iconPosition

#### vcl-plotly

- added `@Input() width: number` and `@Input() height: number` to provide plot dimensions
  in percentages relative to the parent element which will be kept on window resize

## 0.3.x (?)

### Notes

This release brings back hammerjs into the main package.
A `compatibility` release without hammerjs is found on github.

```
npm install ng-vcl/ng-vcl#dist_v0.3-comp
```

### Changes

- (BREAKING) Added hammerjs to peer dependencies
- (BREAKING) requires Angular ^4.2.0
- (BREAKING) Removed kitchen sink module: `VCLModule`
- Replaced all internal click events with tap events
- metalist:
  - (BREAKING) metalist items will be declared via `<vcl-metalist-item>` elements instead of using the item attribute.
  - (BREAKING) Use `selectionMode`/`mode` to enable multi selection
- dropdown:
  - (BREAKING) dropdown items will be declared via `<vcl-dropdown-option>` elements instead of using the item attribute.
  - (BREAKING) Use `selectionMode`/`mode` to enable multi selection
  - (BREAKING) removed support for `minSelectableItems`
  - activated keyboard interaction on by default
- select:
  - (BREAKING) select items will be declared via `<vcl-select-option>` elements instead of using the item attribute.
  - (BREAKING) removed support for `minSelectableItems`
  - (BREAKING) Use `selectionMode`/`mode` to enable multi selection
  - better keyboard interaction
  - activated keyboard interaction on by default
- growl/notification:
  - (BREAKING) renamed the `growl` module to `notification`. This affects the following classes
    - `VCLGrowlModule` to `VCLNotificationModule`
    - `GrowlService` to `NotificationService`
    - `GrowlOptions` to `NotificationOptions`
    - `GrowlType` to `NotificationType`
    - `GrowlPosition` to `NotificationPosition`
    - `Growl` to `Notification`
- busy-indicator:
  - (BREAKING) renamed module to VCLBusyIndicatorModule
  - added vcl-busy-indicator component
  - add support for straight indicator in vcl-busy-indicator and vclBusy
- textarea:
  - autogrow defaults to false now
- button-group:
  - (BREAKING) removed selectedIndex attribute
  - Added support for ngModel
- popover
  - (BREAKING) renamed `open` to `visible`
  - support template reference variable as target
  - provide open(), close() and toggle() methods on component
- jss-form:
  - (BREAKING) temporarily removed
- l10n:
  - Added `L10nAsyncLoader`
- layer:
  - (BREAKING) Removed offClickClose option
  - (BREAKING) Use `VCLLayerModule.forRoot()` and `VCLLayerModule.forChild()` for imports
  - (BREAKING) Renamed `LayerWrapperComponent` to `LayerContainerComponent`
  - Non-modal layers block background interaction and are closed on a background click
  - Support dynamic creation of component layers
- radio-button:
  - (BREAKING) Removed VCLRadioGroupModule and reimplemented radio-group in VCLRadioButtonModule
  - (BREAKING) radio-group options must be declared via radio-buttons instead of using the options attribute.
- navigation:
  - (BREAKING) removed `selectedItem` attribute from nav
  - (BREAKING) removed `touchAction` attribute from nav
  - (BREAKING) removed `navigationItems` attribute from nav
  - (BREAKING) removed `selected` attribute from item
  - (BREAKING) removed `active` attribute from item
  - (BREAKING) ng router navigation is not used by default. To enable set `useRouter` to `true`
  - Added `useRouter` attribute
- slider:
  - (BREAKING) scaleNames attribute renamed to scale
  - value attribute switched to 2-way-binding
  - Added support for mousewheel
- wormhole:
  - (BREAKING) renamed wormhole directive selector and attributes
  - (BREAKING) removed `WormholeRef` class. Use `Wormhole` instead
  - (BREAKING) replaced `WormholeManager` with `WormholeHost` class
  - (BREAKING) removed `VCLWormholeModule.withRootComponents`
  - (BREAKING) reimplement `WormholeService` as `DomWormholeHost`
  - add `DomComponentWormhole`
- vcl-month-picker:
  - renamed `@Input() minSelectableItems: number` to `@Input() minSelectableMonths: number`
  - renamed `@Input() maxSelectableItems: number` to `@Input() maxSelectableMonths: number`
- alert
  - introduce confirmAction

## 0.2.9 (2017-03-21)

### Breaking Changes

- vcl-plotly:
  - renamed `@Input() elementId: string` to `@Input() plotId: string`

### Changes

- vcl-plotly:
  - plot will only be displayed once it's rendered to the DOM
  - added `restyle`, `relayout`, `update`, `redraw`, `recreate` wrapper functions
  - updated README.md

## 0.2.1 (2017-03-01)

Bugfix release

## 0.2.0 (2017-02-24)

### Breaking Changes

- Replaced tap with click events
- Removed hammerjs from peer dependencies
- dropdown/select: removed value attribute. Use (ngModel) instead
- slider: requires hammerjs to work

## 0.1.2 (2017-02-17)

### Changes

- button-group:
  - Performance optimizations
  - Remove redundant (change) event => use (selectedIndexChange) instead

### Bug Fixes

- select: toggle dropdown on button tap

## 0.1.1 (2017-02-17)

### Changes

- label: support for-attribute

### Bug Fixes

- select: do not focus on ngModel.writeValue
- date-picker: fix height for ie11
- token-input: backspace did not work on ie11

## 0.1.0 (2017-02-15)

### Notes

- Packages are now published via npm and are semver compliant!
- The npm scope for all packages is @ng-vcl
- The core package is @ng-vcl/ng-vcl
- Some components were outsourced in own packages
- @ng-vcl packages are now aot ready and provide sources in the esm format

### Links

- [@ng-vcl/ng-vcl README](https://www.npmjs.com/package/@ng-vcl/ng-vcl)
- [Complete list of packages](https://www.npmjs.com/~ng-vcl)

### Breaking Changes

- components moved to packages:
  - json-editor moved to @ng-vcl/json-editor package
  - store store moved to @ng-vcl/store package
  - jss-form moved to @ng-vcl/jss-form package
  - adv-http moved to @ng-vcl/adv-http package
  - plotly moved to @ng-vcl/plotly package
- vcl-tab-nav:
  - removed vcl-tab-content directive
- vcl-token:
  - renamed events from 'onChange' to 'change'
  - renamed events from 'onRemove' to 'remove'
- vcl-popover
  - `state` is now `open` and accepts boolean
  - tether is removed, do not use custom parameters of tether.js
  - input for target and attachment-positions changed into seperate variable for X and Y
- vcl-input:
  - Input 'value' is removed, use ngModel like you would with a regular input
  - removed event-emitters since they are not needed
- vcl-flip-switch:
  - switched to 2-way-binding
- vcl-button:
  - rename vcl-button-content to vclButtonStateContent
  - merge vclButtonStateContent attribute with state attribute
  - remove busyLabel, prepIconBusy and appIconBusy (use vclButtonStateContent instead)
- vclBusy:
  - Renamed [vcl-busy] to [vclBusy]
- offClick
  - Renamed [off-click] to [offClick]
- wormhole:
  - Refactoring: see [readme](https://github.com/ng-vcl/ng-vcl/commit/3b16c58421d2300c8f79aec674ced4ca31802ef0)
- vcl-layer:
  - Added @Layer directives
  - Removed ComponentLayer subclass props

## 2017-01-20 - [71a9050](https://github.com/ng-vcl/ng-vcl/commit/71a90504c2d422599bf7bf289c54ea795641459c)

### Breaking Changes

- vcl-month-picker:
  - removed `@Input() useShortNames: boolean`, month names now default to short names, to use long month names, see `dateOptions` changes (have to pass in `{ month: 'long' }`)

### Changes

- vcl-month-picker:
  - introduced `@Input() locales: input: string | string[]`, see [Date.toLocaleDateString()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toLocaleDateString) first parameter
  - introduced `@Input() dateOptions: any`, see [Date.toLocaleDateString()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toLocaleDateString) second parameter

## 2017-01-17 - e3c8f1f

### Breaking Changes

- vcl-dropdown: see [readme](https://github.com/ng-vcl/ng-vcl/blob/master/src/components/dropdown/README.md)
  - "select"-event is now "change"
  - the select-event returns now an value-array instead of the items
  - items behave like [html5-options](http://www.w3schools.com/tags/tag_select.asp)
- layer:
  - name reference support removed
  - introduce component layers and LayerRefs

### Changes:

- added vcl-alert
- added vcl-busy
- added vcl-growl
- added vcl-file-input
- select no longer uses tether

### Bugfixes

## 2016-12-14 - 15979eb

### Breaking Changes

- angular >= 2.3.0 required
- vcl-layer: The `<vcl-layer-base>` it added automatically to the app root
- wormhole: Renamed directives to `wormhole`/`connectWormhole`
