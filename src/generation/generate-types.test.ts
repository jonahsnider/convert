import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { isTypeAliasDeclaration } from 'typescript/ast/is';
import { API } from 'typescript/sync';
import { afterAll, expect, test } from 'vitest';
import { conversions } from '../conversions/conversions.ts';
import { expandUnits } from '../conversions/macros/expand.ts';
import { MeasureKind } from '../types/public.ts';

const filename = resolve('src/generated/types.ts');
const api = new API();
afterAll(() => api.close());
const program = api.createProgram([filename], { noEmit: true, strict: true, skipLibCheck: true, types: [] });
const source = program.getSourceFile(filename);
assert(source);
const { checker } = program.getProject();
const declaration = source.statements.find(
	(statement) => isTypeAliasDeclaration(statement) && statement.name.text === 'UnitsByMeasure',
);
assert(declaration);
const unitsByMeasure = checker.getTypeAtLocation(declaration);

test('generated unit types compile', () => {
	expect([
		...program.getProgramDiagnostics(),
		...program.getGlobalDiagnostics(),
		...program.getSyntacticDiagnostics(),
		...program.getSemanticDiagnostics(),
	]).toEqual([]);
});

test.each([...conversions.values()].map((measure) => ({ name: MeasureKind[measure.kind], measure })))(
	'$name types accept exactly the runtime units',
	({ measure }) => {
		const property = checker.getPropertyOfType(unitsByMeasure, String(measure.kind));
		assert(property);
		const type = checker.getTypeOfSymbolAtLocation(property, declaration);
		const members = type.isUnionType() ? type.getTypes() : [type];
		const names = members.map((member) => {
			assert(member.isStringLiteralType());
			return member.value;
		});
		const expected = expandUnits(measure.units).flatMap((unit) => unit.names.concat(unit.symbols ?? []));

		expect(new Set(names)).toEqual(new Set(expected));
	},
);
