export function cn(...classes: Array<string | undefined | null | false>): string {
  return classes.filter(Boolean).join(" ");
}

export function formatWhatsAppUrl(message?: string): string {
  const base = "https://wa.me/918789777497";
  if (!message) {
    return `${base}?text=${encodeURIComponent(
      "Hi Pepper Theory, I'd like to discuss a project."
    )}`;
  }
  return `${base}?text=${encodeURIComponent(message)}`;
}
