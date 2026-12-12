import { Macros } from '../macros/macros.ts';
import { type Measure, MeasureKind } from '../types.ts';

export const illuminance: Measure = {
	kind: MeasureKind.Illuminance,
	best: ['nlx', 'µlx', 'lux', 'klx'],
	units: [
		// https://en.wikipedia.org/wiki/Lux
		// https://en.wikipedia.org/wiki/Lumen_(unit)
		{ names: ['lux'], symbols: ['lx'], ratio: 1 },
		{ macro: Macros.si, names: ['lux'], symbols: ['lx'], ratio: 1 },

		{ names: ['lumen per square meter'], symbols: ['lm/m2', 'lm/m²'], ratio: 1 },

		// https://en.wikipedia.org/wiki/Foot-candle
		// 1 fc = 1 lm/ft² = 1 / 0.3048² lx, exactly
		{ names: ['foot-candle', 'foot candle'], symbols: ['fc', 'ft-c'], ratio: 1 / 0.3048 ** 2 },

		// https://en.wikipedia.org/wiki/Phot
		{ names: ['phot'], symbols: ['ph'], ratio: 10_000 },
	],
};
