import { describe } from 'vitest';
import { assertConversions } from '../../../test/assert-conversion.ts';

describe('conversions', () => {
	assertConversions([
		{ from: [1, 'bit'], to: [0.001, 'kb'] },
		{ from: [1, 'kilobit'], to: [0.001, 'Mb'] },
		{ from: [1, 'octet'], to: [8, 'bits'] },
		{ from: [16, 'bits'], to: [2, 'octets'] },
		{ from: [1, 'octect'], to: [8, 'bits'] },
		{ from: [16, 'bits'], to: [2, 'octects'] },
	]);
});
