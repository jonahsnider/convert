import { type Measure, MeasureKind } from '../types.ts';

export const angle: Measure = {
	kind: MeasureKind.Angle,
	best: ['deg'],
	// Ratios are relative to the arcsecond, so every unit except the radian is an integer and bigint conversions are exact
	units: [
		{ names: ['radian', 'radians'], symbols: ['rad', 'rads', 'r'], ratio: () => 648000 / Math.PI },
		{ names: ['turn', 'turns'], ratio: 1_296_000 },
		{ names: ['degree', 'degrees'], symbols: ['deg', 'degs', '°'], ratio: 3600 },
		{
			names: ['gradian', 'gradians'],
			symbols: ['gon', 'gons', 'grad', 'grads', 'grade', 'grades'],
			ratio: 3240,
		},
		{
			names: ['arcminute', 'arcminutes', 'minutes of arc'],
			symbols: ['arcmin', 'arcmins'],
			ratio: 60,
		},
		{
			names: ['arcsecond', 'arcseconds', 'seconds of arc'],
			symbols: ['arcsec', 'arcsecs'],
			ratio: 1,
		},
	],
};
