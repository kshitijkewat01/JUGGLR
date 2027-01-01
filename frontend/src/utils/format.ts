// Small helpers for showing data nicely.

// 4812 → "4,812"
export const formatNumber = (n: number) => n.toLocaleString('en-US');

// "Leo Martins" → "LM"
export const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

// "IN" → 🇮🇳 (phones draw a flag from two special "regional indicator" letters)
export const flag = (countryCode: string) =>
  countryCode
    .toUpperCase()
    .split('')
    .map((ch) => String.fromCodePoint(0x1f1e6 + ch.charCodeAt(0) - 65))
    .join('');

// 23 → "00:23"
export const formatSeconds = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;