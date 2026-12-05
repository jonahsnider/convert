import { expect, test } from 'vitest';
import { conversions as allConversions } from '../conversions/conversions.ts';
import { type Conversions, MeasureKind } from '../conversions/types.ts';
import { generateBestUnits } from './generate-best-units.ts';

test('best units for every measure are sorted from smallest to largest', () => {
	expect(() => generateBestUnits(allConversions)).not.toThrow();
});

test('throws when best units are not sorted from smallest to largest', () => {
	const conversions: Conversions = new Map([
		[
			MeasureKind.Length,
			{
				kind: MeasureKind.Length,
				best: ['m', 'km', 'cm'],
				units: [
					{ names: ['meter'], symbols: ['m'], ratio: 1 },
					{ names: ['kilometer'], symbols: ['km'], ratio: 1000 },
					{ names: ['centimeter'], symbols: ['cm'], ratio: 0.01 },
				],
			},
		],
	]);

	expect(() => generateBestUnits(conversions)).toThrowErrorMatchingInlineSnapshot(
		'[RangeError: Best units must be sorted from smallest to largest, but cm comes after km]',
	);
});

test('british-imperial best units fall back to imperial best units', () => {
	const conversions: Conversions = new Map([
		[
			MeasureKind.Length,
			{
				kind: MeasureKind.Length,
				best: { metric: ['m'], imperial: ['ft'] },
				units: [
					{ names: ['meter'], symbols: ['m'], ratio: 1 },
					{ names: ['foot'], symbols: ['ft'], ratio: 0.3048 },
				],
			},
		],
	]);

	const code = generateBestUnits(conversions);

	expect(code).toContain(`[[["m",1]]],\n  [[["ft",1]]],\n  [[["ft",1]]]\n]`);
	expect(code).toContain(`'british-imperial': 'ft';`);
});
