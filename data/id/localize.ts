/**
 * Overlay translated text onto an English record array, keyed by a stable
 * structural field (slug, id, index…). Structural fields stay single-sourced
 * in data/en; a missing translation throws at module load instead of
 * silently rendering English on an Indonesian page.
 */
export function localize<T, K extends string | number, O extends Partial<T>>(
  source: readonly T[],
  key: (item: T) => K,
  translations: Record<K, O>,
): T[] {
  return source.map((item) => {
    const k = key(item);
    const overrides = translations[k];
    if (!overrides) {
      throw new Error(`[data/id] Missing Indonesian translation for "${String(k)}"`);
    }
    return { ...item, ...overrides };
  });
}
