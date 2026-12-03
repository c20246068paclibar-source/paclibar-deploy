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

export function formatPaymentMethod(value: string | null | undefined): string {
    switch (value) {
        case 'cash':
            return 'Cash';
        case 'bank_transfer':
            return 'Bank transfer';
        case 'e_wallet':
            return 'E-wallet';
        case 'gcash':
            return 'GCash';
        case 'discuss':
            return 'Discuss with administrator';
        default:
            return 'Payment method not specified';
    }
}
