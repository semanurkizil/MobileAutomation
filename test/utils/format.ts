/** "$ 29.99" -> 29.99 */
export const parsePrice = (text: string) => Number(text.replace(/[^0-9.]/g, ''));
