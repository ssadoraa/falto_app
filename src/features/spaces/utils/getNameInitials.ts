export function getNameInitials(fullName: string | null | undefined): string {
	const words = fullName?.trim().split(/\s+/).filter(Boolean) ?? [];

	if (words.length === 0) return "?";
	if (words.length === 1) return words[0].slice(0, 2).toLocaleUpperCase("pt-BR");

	const firstInitial = words[0][0];
	const lastInitial = words[words.length - 1][0];

	return `${firstInitial}${lastInitial}`.toLocaleUpperCase("pt-BR");
};