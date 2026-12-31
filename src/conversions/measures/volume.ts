import { Macros } from '../macros/macros.ts';
import { type Measure, MeasureKind } from '../types.ts';

export const volume: Measure = {
	kind: MeasureKind.Volume,
	best: {
		metric: ['mL', 'L'],
		imperial: ['tsp', 'tbsp', 'fl oz', 'cup', 'pt', 'qt', 'gal'],
		'british-imperial': ['imp fl oz', 'imp pt', 'imp gal'],
	},
	units: [
		{
			names: ['cubic meter', 'cubic meters', 'cubic metre', 'cubic metres', 'stere', 'steres'],
			symbols: ['m³', 'm3'],
			ratio: 1,
		},
		{ macro: Macros.volumeSi, names: ['meter', 'meters', 'metre', 'metres'], symbols: ['m3', 'm³'], ratio: 1 },

		{
			names: ['liter', 'liters', 'litre', 'litres'],
			symbols: ['l', 'L'],
			ratio: 1e-3,
		},
		{ macro: Macros.si, names: ['liter', 'liters', 'litre', 'litres'], symbols: ['l', 'L'], ratio: 1e-3 },

		// https://en.wikipedia.org/wiki/Cubic_mile
		{ names: ['cubic mile', 'cubic miles'], symbols: ['cu mi', 'mi3', 'mi³'], ratio: 4_168_181_825.440_579_4 },
		// https://en.wikipedia.org/wiki/Acre-foot
		{ names: ['acre-foot', 'acre-feet'], symbols: ['ac⋅ft', 'ac ft'], ratio: 1233.481_837_547_52 },
		// https://en.wikipedia.org/wiki/Cubic_yard
		{ names: ['cubic yard', 'cubic yards'], symbols: ['cu yd', 'yd3', 'yd³'], ratio: 0.764_554_857_984 },
		// https://en.wikipedia.org/wiki/Cubic_foot
		{ names: ['cubic foot', 'cubic feet'], symbols: ['cu ft', 'ft3', 'ft³'], ratio: 0.028_316_846_592 },
		// https://en.wikipedia.org/wiki/Board_foot
		// 1 board foot = 144 cubic inches, exactly
		{ names: ['board foot', 'board feet'], ratio: 0.002_359_737_216 },
		// https://en.wikipedia.org/wiki/Cubic_inch
		{ names: ['cubic inch', 'cubic inches'], symbols: ['cu in', 'in3', 'in³'], ratio: 0.000_016_387_064 },
		// https://en.wikipedia.org/wiki/Ton#Units_of_volume
		// 1 measurement ton = 40 cubic feet, exactly
		{ names: ['measurement ton', 'measurement tons'], symbols: ['MTON'], ratio: 1.132_673_863_68 },
		// 36 imperial gallons * 4.54609 L/gallon = 163.65924 L
		// https://www.legislation.gov.uk/ukpga/1910/8/pdfs/ukpga_19100008_en.pdf
		// https://www.legislation.gov.uk/ukpga/1985/72/schedule/1
		{ names: ['imperial barrel', 'imperial barrels'], symbols: ['imp bbl'], ratio: 36 * 0.004_546_09 },
		// https://en.wikipedia.org/wiki/Bushel#Imperial_bushel
		{ names: ['imperial bushel', 'imperial bushels'], symbols: ['imp bsh', 'imp bu'], ratio: 0.036_368_72 },
		{ names: ['imperial peck', 'imperial pecks'], symbols: ['pk', 'imp pk'], ratio: 0.009_092_18 },
		{ names: ['imperial gallon', 'imperial gallons'], symbols: ['imp gal'], ratio: 0.004_546_09 },
		{ names: ['imperial quart', 'imperial quarts'], symbols: ['imp qt'], ratio: 0.001_136_522_5 },
		{ names: ['imperial pint', 'imperial pints'], symbols: ['imp pt'], ratio: 0.000_568_261_25 },
		// https://en.wikipedia.org/wiki/Fluid_ounce
		{ names: ['imperial fluid ounce', 'imperial fluid ounces'], symbols: ['imp fl oz'], ratio: 28.413_062_5e-6 },

		// https://en.wikipedia.org/wiki/United_States_customary_units#Fluid_volume
		{ names: ['teaspoon', 'teaspoons', 'US teaspoon', 'US teaspoons'], symbols: ['tsp'], ratio: 4.928_921_593_75e-6 },
		{
			names: ['tablespoon', 'tablespoons', 'US tablespoon', 'US tablespoons'],
			symbols: ['tbsp'],
			ratio: 14.786_764_781_25e-6,
		},
		// https://en.wikipedia.org/wiki/Fluid_ounce
		{
			names: ['US fluid ounce', 'US fluid ounces'],
			symbols: ['fl oz', 'fl. oz.', 'oz. fl.'],
			ratio: 29.573_529_562_5e-6,
		},
		// https://en.wikipedia.org/wiki/Cup_(unit)
		{ names: ['cup', 'cups'], symbols: ['c'], ratio: 236.588_236_5e-6 },
		// https://en.wikipedia.org/wiki/Cup_(unit)#Legal_cup
		{ names: ['US legal cup', 'US legal cups'], symbols: ['US lc'], ratio: 240e-6 },
		// https://en.wikipedia.org/wiki/Pint
		{ names: ['pint', 'pints', 'US liquid pint', 'US liquid pints'], symbols: ['pt', 'p'], ratio: 4.731_764_73e-4 },
		// https://en.wikipedia.org/wiki/Quart
		{ names: ['quart', 'quarts', 'US liquid quart', 'US liquid quarts'], symbols: ['qt'], ratio: 9.463_529_46e-4 },
		// https://en.wikipedia.org/wiki/Gallon
		{
			names: ['gallon', 'gallons', 'US liquid gallon', 'US liquid gallons'],
			symbols: ['gal'],
			ratio: 0.003_785_411_784,
		},

		// https://en.wikipedia.org/wiki/United_States_customary_units#Dry_volume
		// https://en.wikipedia.org/wiki/Dry_measure#US_units_of_dry_measure

		// https://en.wikipedia.org/wiki/Bushel
		{ names: ['US bushel', 'US bushels'], symbols: ['US bsh', 'US bu'], ratio: 35.239_070_166_88e-3 },
		// https://en.wikipedia.org/wiki/Peck
		{ names: ['US peck'], symbols: ['US pk'], ratio: 8.809_767_541_72e-3 },
		// https://en.wikipedia.org/wiki/Gallon#US_dry_gallon
		{ names: ['US dry gallon'], symbols: ['US dry gal'], ratio: 4.404_883_770_86e-3 },
		// https://en.wikipedia.org/wiki/Barrel_(unit)#Dry_goods_in_the_US
		// 1 US dry barrel = 7056 cubic inches, exactly
		{ names: ['US dry barrel', 'US dry barrels'], symbols: ['US dry bbl'], ratio: 115.627_123_584e-3 },
		// https://en.wikipedia.org/wiki/Quart#US_dry_quart
		{ names: ['US dry quart'], symbols: ['US dry qt'], ratio: 1.101_220_942_715e-3 },
		// https://en.wikipedia.org/wiki/Pint#US_dry_pint
		{ names: ['US dry pint'], symbols: ['US dry pt'], ratio: 550.610_471_357_5e-6 },
	],
};
