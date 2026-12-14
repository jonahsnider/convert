import { bestUnits } from '../generated/best-units.ts';
import { differences, unitsObject } from '../generated/parse-unit.ts';
import type { BestConversion, BestConversionOptions, Converter } from '../types/converter.ts';
import type { BestKind, MeasureKind } from '../types/public.ts';
import type { BestUnitsForUnit, MeasuresByUnit, Unit } from '../types/units.ts';
import type { LiteralToPrimitive } from '../types/utils.ts';

// Importing MeasureKind will cause the entire enum to be included in the output, which increases bundle size
// This workaround allows me to just hardcode the value, but ensures it doesn't become inaccurate if the enum changes
const MeasureKindTime: MeasureKind.Time = 14;

/**
 * Convert a positive ratio into an exact fraction of bigints, using its shortest decimal representation.
 * For example, `0.001` becomes `[1n, 1000n]` and `1e+30` becomes `[10n ** 30n, 1n]`.
 */
function toFraction(ratio: number): [numerator: bigint, denominator: bigint] {
	const [mantissa, exponent] = String(ratio).split('e') as [string, string?];
	const [whole, decimals = ''] = mantissa.split('.') as [string, string?];
	const scale = Number(exponent ?? 0) - decimals.length;
	const numerator = BigInt(whole + decimals);

	return scale < 0 ? [numerator, 10n ** BigInt(-scale)] : [numerator * 10n ** BigInt(scale), 1n];
}

function convertTo<Q extends number | bigint>(from: string, quantity: Q, to: string): LiteralToPrimitive<Q> {
	let parsedTo = unitsObject[to as Unit];

	if (!parsedTo) {
		throw new RangeError(`${to} is not a valid unit`);
	}

	let parsedFrom = unitsObject[from as Unit];

	if (parsedFrom[0] !== parsedTo[0]) {
		if (parsedFrom[0] === MeasureKindTime && to === 'm') {
			// Going from time to meters, you meant to do minutes
			parsedTo = unitsObject.min;
		} else if (from === 'm' && parsedTo[0] === MeasureKindTime) {
			parsedFrom = unitsObject.min;
		} else {
			throw new RangeError(`Cannot convert between different measures: ${from} and ${to}`);
		}
	}

	const fromRatio = parsedFrom[1];
	const toRatio = parsedTo[1];

	if (typeof quantity === 'bigint') {
		if (
			(from in differences || to in differences) &&
			differences[from as keyof typeof differences] !== differences[to as keyof typeof differences]
		) {
			throw new RangeError(
				`Conversion for ${from} to ${to} cannot be calculated as one of the units has a conversion difference which cannot be expressed with bigints`,
			);
		}

		if (Number.isSafeInteger(fromRatio) && Number.isSafeInteger(toRatio)) {
			return ((quantity * BigInt(fromRatio)) / BigInt(toRatio)) as LiteralToPrimitive<Q>;
		}

		const [fromNumerator, fromDenominator] = toFraction(fromRatio);
		const [toNumerator, toDenominator] = toFraction(toRatio);

		return ((quantity * fromNumerator * toDenominator) / (fromDenominator * toNumerator)) as LiteralToPrimitive<Q>;
	}

	if (from in differences) {
		if (to in differences) {
			return (((quantity as number) + differences[from as keyof typeof differences]) * (fromRatio / toRatio) -
				differences[to as keyof typeof differences]) as LiteralToPrimitive<Q>;
		}

		return (((quantity as number) + differences[from as keyof typeof differences]) *
			(fromRatio / toRatio)) as LiteralToPrimitive<Q>;
	}

	if (to in differences) {
		return (quantity * (fromRatio / toRatio) - differences[to as keyof typeof differences]) as LiteralToPrimitive<Q>;
	}

	return (quantity * (fromRatio / toRatio)) as LiteralToPrimitive<Q>;
}

function convertToBest<Q extends number | bigint, U extends Unit>(
	quantity: Q,
	from: U,
	kind: BestKind,
	exclude: readonly string[] | undefined,
): BestConversion<Q, BestUnitsForUnit<U>> {
	const fromMeasure = unitsObject[from][0];
	const best = bestUnits[kind === 'imperial' ? 1 : kind === 'british-imperial' ? 2 : 0][fromMeasure];

	const smallestUnit = best[0][0];

	let bestUnit: BestUnitsForUnit<U> | undefined;

	// Ratios in `best` are relative to the smallest unit, so it's always used as the base, even if it's excluded
	const baseQuantity = convertTo(from, quantity, smallestUnit);
	const absQuantity = baseQuantity < 0 ? -baseQuantity : baseQuantity;

	for (let i = 0; i < best.length; i++) {
		// biome-ignore lint/style/noNonNullAssertion: This is safe because we know the best array is not empty
		const bestEntry = best[i]!;

		if (exclude?.includes(bestEntry[0])) {
			continue;
		}

		// The smallest unit that isn't excluded is always used as a fallback
		if (bestUnit === undefined || absQuantity >= bestEntry[1]) {
			bestUnit = bestEntry[0] as BestUnitsForUnit<U>;
		} else {
			break;
		}
	}

	if (bestUnit === undefined) {
		throw new RangeError(`All best units for ${from} were excluded`);
	}

	const result = convertTo(from, quantity, bestUnit);

	return {
		quantity: result,
		unit: bestUnit,
		toString: (toFixed?: number) =>
			`${typeof result === 'bigint' || toFixed === undefined ? result : result.toFixed(toFixed)} ${bestUnit}` as `${LiteralToPrimitive<Q>} ${BestUnitsForUnit<U>}`,
	};
}

type ConverterThis<Q extends number | bigint, U extends Unit> = {
	_quantity: Q;
	_from: U;
};

function convertToAny<Q extends number | bigint, U extends Unit>(
	this: ConverterThis<Q, U>,
	to: MeasuresByUnit<U>,
): LiteralToPrimitive<Q>;
function convertToAny<Q extends number | bigint, U extends Unit, K extends BestKind = 'metric'>(
	this: ConverterThis<Q, U>,
	to: 'best',
	kind?: K | undefined,
	options?: BestConversionOptions<BestUnitsForUnit<U>> | undefined,
): BestConversion<Q, BestUnitsForUnit<U>>;
function convertToAny<Q extends number | bigint, U extends Unit, K extends BestKind = 'metric'>(
	this: ConverterThis<Q, U>,
	to: MeasuresByUnit<U> | 'best',
	kind?: K | undefined,
	options?: BestConversionOptions<BestUnitsForUnit<U>> | undefined,
): LiteralToPrimitive<Q> | BestConversion<Q, BestUnitsForUnit<U>> {
	if (to === 'best') {
		return convertToBest(this._quantity, this._from, kind ?? 'metric', options?.exclude);
	}

	return convertTo(this._from, this._quantity, to);
}

/**
 * Convert a given quantity of a unit into another unit.
 *
 * @param quantity - The quantity of the `from` unit you want to convert
 * @param from - The unit you are converting from
 *
 * @returns An object you can use to convert the provided quantity
 *
 * @public
 */
export function convert<Q extends number | bigint, U extends Unit>(
	quantity: Q,
	from: U,
): Converter<Q, MeasuresByUnit<U>> {
	if (!(from in unitsObject)) {
		throw new RangeError(`${from} is not a valid unit`);
	}

	return {
		to: convertToAny.bind({ _quantity: quantity, _from: from }),
	} as Converter<Q, MeasuresByUnit<U>>;
}
