const SHORT_MONTHS_PT = [ 'jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez' ] as const;

export function formatDate(isoDate?: string | null): string {
	if (!isoDate) return '';

	const dateOnlyMatch = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
	if (dateOnlyMatch) {
		const [, year, month, day] = dateOnlyMatch;
		return `${day}/${month}/${year}`;
	}

	const date = new Date(isoDate);
	if (Number.isNaN(date.getTime())) return '';

	return date.toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
}

export function formatDateTime(
	isoDate?: string | null,
	options?: { includeSeconds?: boolean; dateOnlyFallbackTime?: string }
): string {
	if (!isoDate) return '';

	const dateOnlyMatch = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
	if (dateOnlyMatch) {
		const [, year, month, day] = dateOnlyMatch;
		const formattedDate = `${day}/${month}/${year}`;
		return options?.dateOnlyFallbackTime
			? `${formattedDate} ${options.dateOnlyFallbackTime}`
			: formattedDate;
	}

	const date = new Date(isoDate);
	if (Number.isNaN(date.getTime())) return '';

	return new Intl.DateTimeFormat('pt-BR', {
		timeZone: 'America/Sao_Paulo',
		day: '2-digit',
		month: '2-digit',
		year: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
		...(options?.includeSeconds ? { second: '2-digit' } : {}),
	}).format(date);
}

export function formatShortDate(isoDate?: string | null): string {
	if (!isoDate) return '';

	const dateOnlyMatch = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
	if (dateOnlyMatch) {
		const [, , month, day] = dateOnlyMatch;
		const monthIndex = Number(month) - 1;
		const shortMonth = SHORT_MONTHS_PT[monthIndex];
		if (!shortMonth) return '';
		return `${String(Number(day)).padStart(2, '0')} ${shortMonth}`;
	}

	const date = new Date(isoDate);
	if (Number.isNaN(date.getTime())) return '';

	const parts = new Intl.DateTimeFormat('pt-BR', {
		timeZone: 'America/Sao_Paulo',
		day: '2-digit',
		month: 'short',
	}).formatToParts(date);

	const day = parts.find((p) => p.type === 'day')?.value ?? '';
	const month = (parts.find((p) => p.type === 'month')?.value ?? '')
		.replace('.', '')
		.toLowerCase();

	return day && month ? `${day} ${month}` : '';
}
