import { describe } from 'vitest';
import { assertConversions } from '../../../test/assert-conversion.ts';

describe('conversions', () => {
	assertConversions([
		{ from: [360, 'degrees'], to: [Math.PI * 2, 'radians'] },
		{ from: [1, 'gradian'], to: [1 / 400, 'turns'] },
		{ from: [1, 'arcminute'], to: [1 / 60, 'degrees'] },
		{ from: [1, 'arcsecond'], to: [1 / 3600, 'degrees'] },

		{ from: [1n, 'turn'], to: [360n, 'degrees'] },
		{ from: [1n, 'turn'], to: [400n, 'gradians'] },
		{ from: [1n, 'turn'], to: [1_296_000n, 'arcseconds'] },
		{ from: [1n, 'degree'], to: [60n, 'arcminutes'] },
		{ from: [1n, 'degree'], to: [3600n, 'arcseconds'] },
		{ from: [9n, 'degrees'], to: [10n, 'gradians'] },
	]);
});
