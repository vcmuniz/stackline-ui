export type ClassValue = string | number | boolean | undefined | null | Record<string, boolean | undefined | null>;

export function cn(...inputs: ClassValue[]): string {
  const classes: string[] = [];
  for (const item of inputs) {
    if (!item) continue;
    if (typeof item === 'string' || typeof item === 'number') {
      classes.push(String(item));
    } else if (typeof item === 'object') {
      for (const [key, val] of Object.entries(item)) {
        if (val) classes.push(key);
      }
    }
  }
  return classes.join(' ');
}
