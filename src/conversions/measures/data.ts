import { Macros } from '../macros/macros.ts';
import { type Measure, MeasureKind } from '../types.ts';

export const data: Measure = {
	kind: MeasureKind.Data,
	best: {
		metric: ['bits', 'B', 'KB', 'MB', 'GB', 'TB', 'PB'],
		imperial: ['bits', 'B', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB'],
	},
	/**
	 * @see https://en.wikipedia.org/wiki/Orders_of_magnitude_(data) Source
	 */
	units: [
		{ names: ['bit', 'bits'], symbols: ['b'], ratio: 1 },

		{ macro: Macros.iec, names: ['bit', 'bits'], symbols: ['b'], ratio: 1 },
		// IEC prefixes that aren't included under the macro
		// Note that IEC says a Kb is 1024 bits and a KB is 8192 bits, but it seems like bad library design to make KB a different unit than kB, especially when MB is SI and not IEC
		// Users can use KiB and Kib if they want IEC values
		{ names: [], symbols: ['Kb'], ratio: 1e3 },
		{ names: [], symbols: ['KB'], ratio: 8e3 },
		{ macro: Macros.si, names: ['bit', 'bits'], symbols: ['b'], ratio: 1 },

		{
			names: ['nibble', 'nibbles', 'semioctet', 'semioctets', 'halfbyte', 'halfbytes'],
			ratio: 4,
		},

		// The misspelled `octect` and `octects` are kept for backwards compatibility
		{ names: ['byte', 'bytes', 'octet', 'octets', 'octect', 'octects'], symbols: ['B'], ratio: 8 },
		{ macro: Macros.iec, names: ['byte', 'bytes'], symbols: ['B'], ratio: 8 },
		{ macro: Macros.si, names: ['byte', 'bytes'], symbols: ['B'], ratio: 8 },

		{ names: ['hextet', 'hextets'], ratio: 16 },
	],
};
