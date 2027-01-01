import type { BestConversion, BestConversionOptions, Converter } from '../types/converter.ts';
import type { BestKind } from '../types/public.ts';
import type { BestUnits, Unit } from '../types/units.ts';
import { convert } from './convert.ts';

const createSplitExpression = () => /(-?(?:\d+)?\.?\d+)\s?(\S+)/g;

function to(
	firstMatch: RegExpExecArray,
	unit: Unit | 'best',
	kind?: BestKind | undefined,
	options?: BestConversionOptions | undefined,
) {
	const isBest = unit === 'best';

	let result = 0;
	let resolvedUnit: BestUnits;
	let isFirstPass = true;

	// The first match validates the input. Resume after it on every call.
	const splitExpression = createSplitExpression();
	splitExpression.lastIndex = firstMatch.index + firstMatch[0].length;
	let match: RegExpExecArray | null = firstMatch;
	do {
		const converted = convert(Number(match[1]), match[2] as Unit).to(
			// biome-ignore lint/style/noNonNullAssertion: isBest and not isFirstPass implies resolvedUnit
			(isBest && !isFirstPass ? resolvedUnit! : unit) as Unit,
		) as number | BestConversion<number, BestUnits>;

		if (isBest && isFirstPass) {
			result += (converted as BestConversion<number, BestUnits>).quantity;
			resolvedUnit = (converted as BestConversion<number, BestUnits>).unit;
			isFirstPass = false;
		} else {
			result += converted as number;
		}

		match = splitExpression.exec(firstMatch.input);
	} while (match);

	if (isBest) {
		// The measure isn't known statically here, so the exclude list can't be narrowed to its best units
		// biome-ignore lint/style/noNonNullAssertion: isBest implies resolvedUnit
		return convert(result, resolvedUnit!).to('best', kind, options as BestConversionOptions<never> | undefined);
	}

	return result;
}

/**
 * Convert several values in a string into a single unit.
 *
 * @example
 * ```ts
 * convertMany('1d 12h').to('hours') === 36;
 * ```
 *
 * @param value - The string to parse as values
 *
 * @public
 */
export function convertMany(value: string): Converter<number, Unit> {
	const splitExpression = createSplitExpression();
	const search = splitExpression.exec(value);

	if (!search) {
		throw new RangeError(`value did not match expression ${splitExpression.source}`);
	}

	// eslint-disable-next-line @typescript-eslint/consistent-type-assertions
	return {
		to: to.bind(undefined, search),
	} as Converter<number, Unit>;
}
