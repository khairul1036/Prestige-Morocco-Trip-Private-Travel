import contentIndex from "../../locales/content-index.json";
import type { Copy } from "./messages";

const index: Record<string, Record<string, Record<string, string>>> = contentIndex;

/** Resolve a field by collection, original item ID and field path. */
export function localizedField(
  copy: Copy,
  collection: string,
  itemId: string,
  field: string,
  source: string,
): string {
  const indexed = index[collection]?.[itemId]?.[field];
  return copy(indexed === source ? indexed : source);
}
