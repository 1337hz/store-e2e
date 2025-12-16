export function parseMoney(text: string): number {
    const t = text.trim().replace(',', '.');
    const m = t.match(/(\d+(\.\d+)?)/);
    if (!m) throw new Error(`Bad money text: "${text}"`);
    return Number(m[1]);
}


export function formatMoney(value: number): string {
    return value.toFixed(2);
}