# Changelog

## [9.0.0](https://github.com/jonahsnider/convert/compare/v8.3.0...v9.0.0) (2027-01-01)


### ⚠ BREAKING CHANGES

* drop CommonJS output with zshy 0.9 and TypeScript 7

### Build System

* drop CommonJS output with zshy 0.9 and TypeScript 7 ([1fc6e34](https://github.com/jonahsnider/convert/commit/1fc6e349a6bfa6a5c2d5b674de306a4ac4208ab7))

## [8.3.0](https://github.com/jonahsnider/convert/compare/v8.2.1...v8.3.0) (2026-12-14)


### Features

* add british-imperial best units ([#900](https://github.com/jonahsnider/convert/issues/900)) ([010719b](https://github.com/jonahsnider/convert/commit/010719bf9ecdb8fe902c3ef29ca16e833914d302)), refs [#676](https://github.com/jonahsnider/convert/issues/676)


### Bug Fixes

* **volume:** use exact board foot, measurement ton and US dry barrel ratios ([#901](https://github.com/jonahsnider/convert/issues/901)) ([32784e7](https://github.com/jonahsnider/convert/commit/32784e7f1ebbce4c8d028b40470fd6f721583c80))

## [8.2.1](https://github.com/jonahsnider/convert/compare/v8.2.0...v8.2.1) (2026-12-01)


### Bug Fixes

* sort illuminance best units from smallest to largest ([#897](https://github.com/jonahsnider/convert/issues/897)) ([d04be3b](https://github.com/jonahsnider/convert/commit/d04be3bcdddda5814147cce3f8785097f63e3ae3))
* use exact pound-force, kip, poundal and psi ratios ([#898](https://github.com/jonahsnider/convert/issues/898)) ([a85696e](https://github.com/jonahsnider/convert/commit/a85696e2a04d77d2be8964340596c8ef8497feba))

## [8.2.0](https://github.com/jonahsnider/convert/compare/v8.1.0...v8.2.0) (2026-11-19)


### Features

* add exclude option to best conversions ([#894](https://github.com/jonahsnider/convert/issues/894)) ([cd3cab0](https://github.com/jonahsnider/convert/commit/cd3cab0cf35e7f984dd7d6d66c2891d43a110cee)), closes [#793](https://github.com/jonahsnider/convert/issues/793)


### Bug Fixes

* support bigint conversions with non-integer ratios ([#896](https://github.com/jonahsnider/convert/issues/896)) ([4f2d89c](https://github.com/jonahsnider/convert/commit/4f2d89cb8e207e11ba7728a9a8e09d15f2dc3f29))

## [8.1.0](https://github.com/jonahsnider/convert/compare/v8.0.2...v8.1.0) (2026-11-15)


### Features

* use TypeScript string literals to define _UnitsByMeasureRaw ([2b626f5](https://github.com/jonahsnider/convert/commit/2b626f51c3dfa036d0000fd3ea47688c0f9f4e58))


### Bug Fixes

* fix hundredweight, pica, and point definitions ([abc52f9](https://github.com/jonahsnider/convert/commit/abc52f9f4e001f7ae1d99e110bfe7e3b3e4aab6d)), closes [#893](https://github.com/jonahsnider/convert/issues/893)

## [8.0.2](https://github.com/jonahsnider/convert/compare/v8.0.1...v8.0.2) (2026-09-10)


### Bug Fixes

* **area:** correct square deci prefix factor ([#836](https://github.com/jonahsnider/convert/issues/836)) ([3729f8c](https://github.com/jonahsnider/convert/commit/3729f8c43995812032b8a1681d8cbe54d78f1ab7))

## [8.0.1](https://github.com/jonahsnider/convert/compare/v8.0.0...v8.0.1) (2026-09-04)


### Bug Fixes

* bump version ([25f4a91](https://github.com/jonahsnider/convert/commit/25f4a91bb16602dd488575b5c2ff56df32c98ac3))

## [8.0.0](https://github.com/jonahsnider/convert/compare/v7.0.2...v8.0.0) (2026-09-03)


### ⚠ BREAKING CHANGES

* convert package to ESM only

### Features

* convert package to ESM only ([55e9e85](https://github.com/jonahsnider/convert/commit/55e9e85cb47e2f615413dfadfd511fab7f634fab))


### Bug Fixes

* fix JSR publishing ([ef101d5](https://github.com/jonahsnider/convert/commit/ef101d5d23785ccf49447f8872d0fc006f1f716d))

## [7.0.2](https://github.com/jonahsnider/convert/compare/v7.0.1...v7.0.2) (2026-07-22)


### Bug Fixes

* **time:** define decade, century, and millenium as multiple of 365.0 day year ([6ae417b](https://github.com/jonahsnider/convert/commit/6ae417b5b162e42a27b06eb916b045ae90784638))
* **volume:** fix conversion ratio for cubic miles ([#821](https://github.com/jonahsnider/convert/issues/821)) ([be4e7f0](https://github.com/jonahsnider/convert/commit/be4e7f02ad3dc09a22b579ab18ec08266253c4bc))
* **volume:** improve precision of imperial barrel definition ([5dee49a](https://github.com/jonahsnider/convert/commit/5dee49aa0739dfb814e30886580c85c3c7bab2e7))

## [7.0.1](https://github.com/jonahsnider/convert/compare/v7.0.0...v7.0.1) (2026-05-15)


### Bug Fixes

* fix devDependencies leaking into .d.ts files ([189635c](https://github.com/jonahsnider/convert/commit/189635c73fc5284bb758ca8a26c4973e0443a0f5)), closes [#809](https://github.com/jonahsnider/convert/issues/809)

## [7.0.0](https://github.com/jonahsnider/convert/compare/v6.0.0...v7.0.0) (2026-02-24)


### ⚠ BREAKING CHANGES

* ES2017 or later is now required

### Features

* add photometry units ([#796](https://github.com/jonahsnider/convert/issues/796)) ([45d9e5e](https://github.com/jonahsnider/convert/commit/45d9e5ec208d04ba7e113c2db758efc5e9b40e28))
* export full conversions object ([#800](https://github.com/jonahsnider/convert/issues/800)) ([dbe85ee](https://github.com/jonahsnider/convert/commit/dbe85ee9c3cd8056ca42339abbdb355fc36adc95))
* require ES2017 and above ([34b4c13](https://github.com/jonahsnider/convert/commit/34b4c136fbefec0aea2706d882f56263973c3bf2))

## [6.0.0](https://github.com/jonahsnider/convert/compare/v5.14.1...v6.0.0) (2026-01-17)


### ⚠ BREAKING CHANGES

* **length:** remove pc symbol for pica unit

### Features

* **length:** add parsec unit ([66d1cda](https://github.com/jonahsnider/convert/commit/66d1cda4d8775f0464e6a1c179a7a027e2302e0a))
* **length:** remove pc symbol for pica unit ([c6c2f7e](https://github.com/jonahsnider/convert/commit/c6c2f7e460c483dcf46a2e44027634008f577743))

## [5.14.1](https://github.com/jonahsnider/convert/compare/v5.14.0...v5.14.1) (2025-12-15)


### Bug Fixes

* fix release ([b50eadc](https://github.com/jonahsnider/convert/commit/b50eadc435303e31d46cefd56964a15c84e3bd14))

## [5.14.0](https://github.com/jonahsnider/convert/compare/v5.13.1...v5.14.0) (2025-12-15)


### Features

* add frequency units ([#780](https://github.com/jonahsnider/convert/issues/780)) ([44eeb18](https://github.com/jonahsnider/convert/commit/44eeb189b663fe77d2f42844a5b21773828fdfb2))

## [5.13.1](https://github.com/jonahsnider/convert/compare/v5.13.0...v5.13.1) (2025-10-29)


### Bug Fixes

* bump version ([d3b42d4](https://github.com/jonahsnider/convert/commit/d3b42d4760c7fefe06ca969f7821d47d4fc6f401)), closes [#774](https://github.com/jonahsnider/convert/issues/774)

## [5.13.0](https://github.com/jonahsnider/convert/compare/v5.12.1...v5.13.0) (2025-10-14)


### Features

* **temperature:** add alternate symbol for Fahrenheit (°F) ([1b1ae88](https://github.com/jonahsnider/convert/commit/1b1ae8892e344060dd2f5ecd3c2704f6c00c4410))

## [5.12.1](https://github.com/jonahsnider/convert/compare/v5.12.0...v5.12.1) (2025-10-11)


### Bug Fixes

* remove unused dependency ([0523dfc](https://github.com/jonahsnider/convert/commit/0523dfc932306199756c8455d087d16b083bec13))

## [5.12.0](https://github.com/jonahsnider/convert/compare/v5.11.0...v5.12.0) (2025-05-09)


### Features

* **mass:** add grain and hundredweight units with precise definitions ([#751](https://github.com/jonahsnider/convert/issues/751)) ([2ea5623](https://github.com/jonahsnider/convert/commit/2ea56235ac775c124c6f8f7356145cef6061db52))

## [5.11.0](https://github.com/jonahsnider/convert/compare/v5.10.0...v5.11.0) (2025-04-24)


### Features

* **mass:** add mcg symbol for micrograms ([94f9e8c](https://github.com/jonahsnider/convert/commit/94f9e8c2e31a1462a7d86076f7b67869c897e620)), closes [#744](https://github.com/jonahsnider/convert/issues/744)

## [5.10.0](https://github.com/jonahsnider/convert/compare/v5.9.0...v5.10.0) (2025-04-11)


### Features

* **angle:** add arcminutes and arcseconds units ([#740](https://github.com/jonahsnider/convert/issues/740)) ([f69bcb8](https://github.com/jonahsnider/convert/commit/f69bcb844f2c845524b6852383fab0e0aace6f2f))

## [5.9.0](https://github.com/jonahsnider/convert/compare/v5.8.0...v5.9.0) (2025-03-27)


### Features

* **area:** add Chinese mu unit ([#738](https://github.com/jonahsnider/convert/issues/738)) ([70ffc35](https://github.com/jonahsnider/convert/commit/70ffc35733fabe289a9a11ac1f5d3f1fbb682720))
* export runtime definition of MeasureKind enum ([9c2796a](https://github.com/jonahsnider/convert/commit/9c2796a0f08ec8b30a9dd0c44cb75f2b0373851e)), closes [#735](https://github.com/jonahsnider/convert/issues/735)
* **temperature:** add alternate symbol for Celsius (°C) ([#734](https://github.com/jonahsnider/convert/issues/734)) ([cfc541c](https://github.com/jonahsnider/convert/commit/cfc541c11ae13b8286daed0e5cde36d55a39de7e))

## [5.8.0](https://github.com/jonahsnider/convert/compare/v5.7.0...v5.8.0) (2025-02-19)


### Features

* **pressure:** add inches of water and inches of mercury units ([#729](https://github.com/jonahsnider/convert/issues/729)) ([534fe1c](https://github.com/jonahsnider/convert/commit/534fe1cdf0c41db9162314361511bb8c42b7e245))

## [5.7.0](https://github.com/jonahsnider/convert/compare/v5.6.1...v5.7.0) (2024-12-07)


### Features

* **mass:** add troy ounce units ([473e5b4](https://github.com/jonahsnider/convert/commit/473e5b4038d33b52b1f5c4f376781d6585dc3049)), closes [#713](https://github.com/jonahsnider/convert/issues/713)

## [5.6.1](https://github.com/jonahsnider/convert/compare/v5.6.0...v5.6.1) (2024-11-11)


### Bug Fixes

* **area:** fix acres being treated as larger than square miles ([b57f18e](https://github.com/jonahsnider/convert/commit/b57f18efae41df609891ae38b0e8d48ad027a529)), closes [#709](https://github.com/jonahsnider/convert/issues/709)

## [5.6.0](https://github.com/jonahsnider/convert/compare/v5.5.1...v5.6.0) (2024-10-27)


### Features

* add getMeasureKind() function for validating inputs ([dd535cc](https://github.com/jonahsnider/convert/commit/dd535ccec9397dbe6218d28a6a02d3d9bdbaea98))

## [5.5.1](https://github.com/jonahsnider/convert/compare/v5.5.0...v5.5.1) (2024-10-24)


### Bug Fixes

* **volume:** improve definition of cubic yards conversion factor ([#695](https://github.com/jonahsnider/convert/issues/695)) ([5c526ad](https://github.com/jonahsnider/convert/commit/5c526ad3d6b8a102683608a536041b12d0c25eff))

## [5.5.0](https://github.com/jonahsnider/convert/compare/v5.4.1...v5.5.0) (2024-10-24)


### Features

* **mass:** add lbs as symbol for pounds ([84f8ce0](https://github.com/jonahsnider/convert/commit/84f8ce0ff262e52863b56bc5f0ed7475c81478bc)), closes [#693](https://github.com/jonahsnider/convert/issues/693)

## [5.4.1](https://github.com/jonahsnider/convert/compare/v5.4.0...v5.4.1) (2024-09-18)


### Bug Fixes

* **energy:** fix best array order ([#691](https://github.com/jonahsnider/convert/issues/691)) ([92f9b33](https://github.com/jonahsnider/convert/commit/92f9b3311aa77a6ee239df7838df58b966d06d4f))

## [5.4.0](https://github.com/jonahsnider/convert/compare/v5.3.0...v5.4.0) (2024-09-11)


### Features

* **energy:** update "best" array to use SI prefixed units ([#679](https://github.com/jonahsnider/convert/issues/679)) ([994fca7](https://github.com/jonahsnider/convert/commit/994fca792c1f34af61fbb45d338f2e1196e1d422))

## [5.3.0](https://github.com/jonahsnider/convert/compare/v5.2.0...v5.3.0) (2024-06-04)


### Features

* add a space separating quantity from unit when converting best conversion to string ([775d3c1](https://github.com/jonahsnider/convert/commit/775d3c169b5dfdfbd82815ec752d450045e35ce8)), closes [#665](https://github.com/jonahsnider/convert/issues/665)
* support spaces between quantity and unit in convertMany() and ms() ([8f7eb2d](https://github.com/jonahsnider/convert/commit/8f7eb2deb47c00c2b2b7a119b051f34581c93fb0))

## [5.2.0](https://github.com/jonahsnider/convert/compare/v5.1.0...v5.2.0) (2024-04-28)


### Features

* support "m" as an alias for minutes ([067a398](https://github.com/jonahsnider/convert/commit/067a398a6f41045586a2d11b95494cd0b5050421)), closes [#659](https://github.com/jonahsnider/convert/issues/659)

## [5.1.0](https://github.com/jonahsnider/convert/compare/v5.0.0...v5.1.0) (2024-04-24)


### Features

* **length:** add US survey foot unit ([25e1d47](https://github.com/jonahsnider/convert/commit/25e1d47c45ee0aff7a41cd9f8d5d2baee170a17e))

## [5.0.0](https://github.com/jonahsnider/convert/compare/v4.14.1...v5.0.0) (2024-02-19)


### ⚠ BREAKING CHANGES

* Exported types have changed, some have been removed. Some supported units were also removed.

### Features

* refactor for simplicity ([#647](https://github.com/jonahsnider/convert/issues/647)) ([e3757ae](https://github.com/jonahsnider/convert/commit/e3757ae32fdf99c11b44b517752856f3f9b52b8e))
