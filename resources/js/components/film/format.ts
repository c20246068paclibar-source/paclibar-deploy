export function formatMoney(value: string | number | undefined): string {
    return Number(value ?? 0).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
}

export function formatDate(value: string): string {
    const date = new Date(value.slice(0, 10) + 'T00:00:00');

    return date.toLocaleDateString(undefined, { dateStyle: 'medium' });
}
