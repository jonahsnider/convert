import { describe, expect, expectTypeOf, test } from 'vitest';
import { assertConversions } from '../../../test/assert-conversion.ts';
import { convert } from '../convert.ts';

describe('conversions', () => {
	assertConversions([
		// 1 US dry barrel = 7056 cubic inches, exactly
		{ from: [1, 'US dry barrel'], to: [115.627_123_584, 'L'] },
		{ from: [1, 'US dry barrel'], to: [7056, 'in3'] },
		{ from: [1, 'US peck'], to: [8.809_767_541_72, 'L'] },
		{ from: [1, 'US dry gallon'], to: [4.404_883_770_86, 'L'] },
		{ from: [1, 'US dry quart'], to: [1.101_220_942_715, 'L'] },
		{ from: [1, 'US dry pint'], to: [550.610_471_357_5, 'mL'] },
		{ from: [1, 'US dry pint'], to: [0.125, 'US dry gallon'] },
		{ from: [1, 'imperial barrel'], to: [163.659_24, 'L'] },
		{ from: [1, 'imperial barrel'], to: [36, 'imperial gallon'] },

		{ from: [2.3, 'cm3'], to: [0.000_002_299_999_999_999_999_6, 'm3'] },
		{ from: [2, 'dm3'], to: [0.002, 'm3'] },
		{ from: [1, 'gallon'], to: [0.003_785_411_784, 'm3'] },
		{ from: [1, 'quart'], to: [946.352_946_000_000_1, 'cm3'] },
		{ from: [1, 'Pm3'], to: [1e45, 'm3'] },
		{ from: [1, 'cubic centimetre'], to: [1, 'cubic centimeter'] },
		{ from: [2, 'cubic metres'], to: [2000, 'cubic decimetres'] },

		{ from: [1, 'ft3'], to: [0.028_316_846_592, 'm3'] },
		{ from: [1, 'yd3'], to: [0.764_554_857_984, 'm3'] },
		{ from: [27, 'ft3'], to: [1, 'yd3'] },

		// 1 board foot = 144 cubic inches and 1 measurement ton = 40 cubic feet, exactly
		{ from: [1, 'board foot'], to: [0.002_359_737_216, 'm3'] },
		{ from: [1, 'board foot'], to: [144 + 0.000_000_000_000_03, 'in3'] },
		{ from: [1, 'MTON'], to: [1.132_673_863_68, 'm3'] },
		{ from: [1, 'MTON'], to: [40, 'ft3'] },

		// 1 mile = 1760 yd = 5280 ft, so a cubic mile is 1760^3 cubic yards = 5280^3 cubic feet
		{ from: [1, 'cubic mile'], to: [4_168_181_825.440_579_4, 'm3'] },
		{ from: [1, 'cubic mile'], to: [1760 ** 3, 'yd3'] },
		{ from: [1, 'cubic mile'], to: [5280 ** 3, 'ft3'] },

		{ from: [1, 'US legal cup'], to: [240 + 0.000_000_000_000_03, 'mL'] },
	]);
});

describe('best units', () => {
	test('imperial uses US customary units', () => {
		expect(convert(10, 'L').to('best', 'imperial').toString(2)).toBe('2.64 gal');
	});

	test('british-imperial uses imperial fluid ounces, pints, and gallons', () => {
		expect(convert(100, 'mL').to('best', 'british-imperial').toString(2)).toBe('3.52 imp fl oz');
		expect(convert(1, 'L').to('best', 'british-imperial').toString(2)).toBe('1.76 imp pt');
		expect(convert(10, 'L').to('best', 'british-imperial').toString(2)).toBe('2.20 imp gal');
		expect(convert(20, 'imp fl oz').to('best', 'british-imperial').toString()).toBe('1 imp pt');
		expect(convert(8, 'imp pt').to('best', 'british-imperial').toString()).toBe('1 imp gal');

		expectTypeOf(convert(1, 'L').to('best', 'british-imperial').unit).toEqualTypeOf<
			'imp fl oz' | 'imp pt' | 'imp gal'
		>();
	});

	test('british-imperial supports exclude', () => {
		expect(
			convert(10, 'L')
				.to('best', 'british-imperial', { exclude: ['imp gal'] })
				.toString(2),
		).toBe('17.60 imp pt');
	});
});
