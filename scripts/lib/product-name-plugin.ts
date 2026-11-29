// @effect-diagnostics nodeBuiltinImport:off - build-time Vite plugin.
/**
 * Renames "T3 Code"/"R3 Code" in UI copy to PRODUCT_NAME at build time, and re-keys translation
 * catalogs (keyed by a hash of the English source) so every language follows. KEEP_AS_IS lists
 * copy about T3 Code itself. Vitest skips it, so unit tests keep asserting the upstream English.
 */
import { hashSource } from "generaltranslation/id";

import { PRODUCT_NAME } from "@t3tools/shared/branding";

/** "T3 Code" (upstream) and "R3 Code" (the fork this app is built on), even across a line break. */
const UPSTREAM_NAME = /\b[TR]3(\s+)Code\b/g;

/** English source strings whose "T3 Code" must not be renamed. */
export const KEEP_AS_IS: ReadonlyArray<string> = [
  // A claim about OpenAI's plan terms for T3 Code; this app's own status comes from its terms table.
  "Eligible usage in T3 Code uses your ChatGPT plan. Manage your shared usage and any credit settings in ChatGPT.",
  // Describes reports sent to T3 Tools; this app does not send them.
  "When you ask, agents show you a short report about T3 Code and send it to the T3 team if you approve.",
  "Agents also report T3 Code problems they hit on their own, such as a T3 tool that failed.",
  // The required attribution names the upstream product.
  "An unofficial fork based on the T3 Code source code. Not affiliated with, endorsed by, or maintained by T3 Tools, Inc.",
  // Imports settings files exported by T3 Code itself.
  "Drop T3 Code or VS Code .json files",
];

const keep = new Set(KEEP_AS_IS);

export const renameProduct = (text: string, name: string = PRODUCT_NAME): string =>
  text.replace(UPSTREAM_NAME, name);

/** Whether `text` mentions the upstream name in a way this plugin rewrites. */
export const mentionsUpstream = (text: string): boolean =>
  !keep.has(text) && new RegExp(UPSTREAM_NAME.source).test(text);

type CatalogValue = string | ReadonlyArray<unknown> | Readonly<Record<string, unknown>>;

const renameDeep = (value: unknown, name: string): unknown => {
  if (typeof value === "string") return renameProduct(value, name);
  if (Array.isArray(value)) return value.map((entry) => renameDeep(entry, name));
  if (value !== null && typeof value === "object")
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [key, renameDeep(entry, name)]),
    );
  return value;
};

const FORMATS = ["ICU", "JSX"] as const;

/**
 * For every English entry that names the upstream product, the key its renamed source hashes to.
 * Entries whose key is not a plain ICU or JSX hash of their text (for example ones with a
 * `$context`) are skipped: they keep rendering in English with the name swapped.
 */
export function renamedKeys(
  english: Readonly<Record<string, CatalogValue>>,
  name: string = PRODUCT_NAME,
): ReadonlyMap<string, string> {
  const keys = new Map<string, string>();
  for (const [key, source] of Object.entries(english)) {
    const mentions =
      typeof source === "string"
        ? mentionsUpstream(source)
        : new RegExp(UPSTREAM_NAME.source).test(JSON.stringify(source));
    if (!mentions) continue;
    for (const dataFormat of FORMATS) {
      if (hashSource({ source: source as never, dataFormat }) !== key) continue;
      keys.set(key, hashSource({ source: renameDeep(source, name) as never, dataFormat }));
      break;
    }
  }
  return keys;
}

/** `catalog` plus, for each renamed key, its translation with the name swapped. */
export function renameCatalog(
  catalog: Readonly<Record<string, unknown>>,
  keys: ReadonlyMap<string, string>,
  name: string = PRODUCT_NAME,
): Record<string, unknown> {
  const out: Record<string, unknown> = { ...catalog };
  for (const [oldKey, newKey] of keys) {
    if (oldKey in catalog) out[newKey] = renameDeep(catalog[oldKey], name);
  }
  return out;
}

const SOURCE_FILE = /\.(?:[cm]?[jt]sx?)$/;
const CATALOG_FILE = /[\\/](?:i18n[\\/]translations|r3[\\/]i18n)[\\/][^\\/]+\.json$/;
const ENGLISH_CATALOG = /[\\/]en\.json$/;

/**
 * Replaces the upstream name inside string literals, template text and JSX text, but leaves
 * strings listed in KEEP_AS_IS. Comments are rewritten too, which is harmless.
 */
export function renameInSource(code: string, name: string = PRODUCT_NAME): string {
  if (!new RegExp(UPSTREAM_NAME.source).test(code)) return code;
  let out = code;
  const placeholders: string[] = [];
  for (const text of KEEP_AS_IS) {
    out = out.split(text).join(`\u0000KEEP${placeholders.length}\u0000`);
    placeholders.push(text);
  }
  out = renameProduct(out, name);
  placeholders.forEach((text, index) => {
    out = out.split(`\u0000KEEP${index}\u0000`).join(text);
  });
  return out;
}

/** The subset of the Vite / Rolldown plugin shape this plugin uses, so either bundler takes it. */
export interface ProductNamePlugin {
  readonly name: string;
  readonly enforce: "pre";
  readonly transform: (code: string, id: string) => { code: string; map: null } | null;
}

export function productNamePlugin(options: {
  readonly englishCatalogs: () => ReadonlyArray<Record<string, CatalogValue>>;
}): ProductNamePlugin | undefined {
  if (process.env.VITEST) return undefined;
  if ((PRODUCT_NAME as string) === "T3 Code") return undefined;
  let keys: ReadonlyMap<string, string> | undefined;
  const renamed = () => {
    if (!keys) {
      const merged = new Map<string, string>();
      for (const english of options.englishCatalogs())
        for (const [oldKey, newKey] of renamedKeys(english)) merged.set(oldKey, newKey);
      keys = merged;
    }
    return keys;
  };
  return {
    name: "product-name",
    enforce: "pre",
    transform(code, id) {
      const file = id.split("?")[0] ?? id;
      if (file.includes("node_modules")) return null;
      if (CATALOG_FILE.test(file)) {
        if (ENGLISH_CATALOG.test(file)) return null;
        const catalog = JSON.parse(code) as Record<string, unknown>;
        return { code: JSON.stringify(renameCatalog(catalog, renamed())), map: null };
      }
      if (!SOURCE_FILE.test(file)) return null;
      const next = renameInSource(code);
      return next === code ? null : { code: next, map: null };
    },
  };
}
