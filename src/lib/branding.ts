/** Contexte marché — Côte d'Ivoire */
export const LOCALE = {
  country: "Côte d'Ivoire",
  city: "Abidjan",
  phonePrefix: "+225",
  phonePlaceholder: "+225 07 00 00 00 00",
  landlinePlaceholder: "+225 27 00 00 00 00",
  emailDomain: "imprimerie.ci",
} as const;

export const PAYMENT_MODES = [
  "Espèces",
  "Orange Money",
  "MTN Mobile Money",
  "Moov Money",
  "Virement bancaire",
  "Chèque",
] as const;

export function demoEmail(local: string): string {
  return `${local}@${LOCALE.emailDomain}`;
}
