import { getNameInitials } from "@/features/spaces/utils/getNameInitials";

describe("getNameInitials", () => {
	it.each([
		["João Silva", "JS"],
		["Maria Oliveira", "MO"],
		["João da Silva", "JS"],
		["Ana Clara Souza", "AS"],
		["Madonna", "MA"],
		["Ana", "AN"],
		[" João Silva ", "JS"],
		["  João   da   Silva  ", "JS"],
	])("deve retornar as iniciais corretas para o nome %s", (fullName, expected) => {
		expect(getNameInitials(fullName)).toBe(expected);
	});

	it.each([
		["", "?"],
		["   ", "?"],
		[null, "?"],
		[undefined, "?"],
	])("deve retornar uma inicial padrão quando o nome for %s", (fullName, expected) => {
		expect(getNameInitials(fullName)).toBe(expected);
	});
});
