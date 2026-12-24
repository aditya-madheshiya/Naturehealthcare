export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function sanitizeWhatsAppText(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}