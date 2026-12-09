import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";

const args = new Set(process.argv.slice(2));
const locales = ["fr", "es"];
const directory = "src/locales";
const models = { fr: "Xenova/opus-mt-en-fr", es: "onnx-community/opus-mt-en-es" };
const utf8 = new TextDecoder("utf-8", { fatal: true });
const readText = path => utf8.decode(readFileSync(path));
const read = path => JSON.parse(readText(path));
const catalog = locale => directory + "/" + locale + ".json";
const messages = new Set();
const content = Object.create(null);
const reviewed = read("scripts/localization-edits.json");
const sharedCopy = read("scripts/localization-shared.json");
const names = new Set(["title", "subtitle", "label", "navLabel", "heading", "text",
  "description", "alt", "placeholder", "aria-label", "cta", "eyebrow", "intro", "message", "excerpt"]);
const skipFields = new Set(["slug", "id", "categoryId", "type", "groupId", "image", "src",
  "url", "date", "to", "t", "icon", "phone", "email"]);
const protectedText = /(?:Prestige Morocco Trip|WhatsApp|Facebook|Instagram|Toyota (?:Land Cruiser )?Prado TX|Mercedes(?: - Benz| Benz)? Vito|https?:\/\/[^\s<>]+|[\w.+-]+@[\w.-]+\.[\p{L}]{2,}|\{\{\w+\}\}|#[\p{L}\p{N}_]+|[\d.,]+\s*(?:EUR|MAD|USD|€)|(?:EUR|MAD|USD|€)\s*[\d.,]+)/gu;
const sentenceBoundaries = new Intl.Segmenter("en", { granularity: "sentence" });
const worthy = value => value && /[\p{L}]/u.test(value) && !/^https?:\/\/|^\/|^#[\w-]+$|^wix:/i.test(value);
function add(value) {
  if (worthy(value)) messages.add(value);
}
function indexRecord(collection, id, data) {
  const fields = Object.create(null);
  function walk(value, path) {
    if (typeof value === "string" && worthy(value)) {
      add(value);
      fields[path.join(".")] = value;
    } else if (Array.isArray(value)) {
      value.forEach((child, index) => walk(child, [...path, index]));
    } else if (value && typeof value === "object") {
      for (const [key, child] of Object.entries(value)) {
        if (!skipFields.has(key)) walk(child, [...path, key]);
      }
    }
  }
  walk(data, []);
  (content[collection] ??= Object.create(null))[id] = fields;
}
for (const collection of ["tours", "blog", "faq", "legal"]) {
  const data = read("src/content/" + collection + ".json");
  if (Array.isArray(data)) {
    for (const entry of data) indexRecord(collection, entry.slug ?? entry.id ?? entry.category, entry);
  } else {
    for (const [id, entry] of Object.entries(data)) indexRecord(collection, id, entry);
  }
}
for (const { alt } of Object.values(read("src/content/images.json"))) add(alt);

// Optional export of explicitly public Wix CMS fields. The exporter supplies Wix _id values.
if (existsSync("src/content/wix-localization.json")) {
  for (const record of read("src/content/wix-localization.json")) {
    if (!record.collectionId || !record._id || !record.fields) throw new Error("Invalid Wix localization export.");
    if (["BookingRequests", "ContactSubmissions"].includes(record.collectionId)) throw new Error("Customer submissions are private.");
    indexRecord(record.collectionId, record._id, record.fields);
  }
}

function scan(path) {
  const source = ts.createSourceFile(path, readText(path), ts.ScriptTarget.Latest, true);
  const curated = /src\/lib\/(site|catalog|booking-options|inquiry-validation|inquiry-schema|inquiries.functions)\.ts$/.test(path);
  function walk(node) {
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
      const parent = node.parent;
      const attribute = ts.isJsxExpression(parent) ? parent.parent : parent;
      const name = ts.isPropertyAssignment(parent) || ts.isJsxAttribute(attribute)
        ? attribute.name.getText(source).replace(/["']/g, "") : "";
      const call = ts.isCallExpression(parent) ? parent.expression.getText(source) : "";
      const conditional = ts.isConditionalExpression(parent) && ts.isCallExpression(parent.parent)
        && parent.parent.expression.getText(source) === "copy" && parent.parent.arguments[0] === parent;
      if ((call === "copy" || call === "msg") && parent.arguments[0] === node ||
          conditional ||
          names.has(name) ||
          curated && /\s|^[A-Z][a-z]/.test(node.text) ||
          /\.tsx$/.test(path) && /\p{L}.*\s+.*\p{L}/u.test(node.text) &&
            /^(default|toast|price|faq|call|duration|country|service|step|book|airport|instant|private|per|choose|please|we |your|select|from|at least|flight|ride|round|one-way|email|first|last|review|full|travel|day|included|not included|request|number|pick|drop|preferred|reservation|enter|something went|something went wrong|\d+–\d+)/i.test(node.text) &&
            !/^(className|sizes|role)$/.test(name)) add(node.text);
    }
    ts.forEachChild(node, walk);
  }
  walk(source);
}
for (const dir of ["src/routes", "src/components/site", "src/components/ui", "src/lib/i18n"]) {
  for (const name of readdirSync(dir).filter(name => /\.[tj]sx?$/.test(name))) scan(dir + "/" + name);
}
for (const file of ["site", "catalog", "booking-options", "inquiry-validation", "inquiry-schema", "inquiries.functions"]) scan("src/lib/" + file + ".ts");
if (existsSync("scripts/localization-extra.json")) for (const value of read("scripts/localization-extra.json")) add(value);

function save(path, value) {
  const json = JSON.stringify(value, null, 2) + "\n";
  if (existsSync(path) && readFileSync(path, "utf8") === json) return;
  const temporary = path + "." + process.pid + ".tmp";
  writeFileSync(temporary, json, "utf8");
  renameSync(temporary, path);
}
function isMalformed(source, value) {
  if (!value) return false;
  const unexpectedMarkup = /[<>]/.test(value) && !/[<>]/.test(source);
  const repetition = /(\S)\1{5,}/u.test(value) && !/(\S)\1{5,}/u.test(source);
  return unexpectedMarkup || repetition || /&(?:t|gt|lt);|\bEbark\b|eseses/u.test(value);
}

function isCorrupted(value) {
  return /\uFFFD|[\u0080-\u009F]|Ã[\u0080-\u00BF]|Â[\u0080-\u00BF]|â[€‚„]|ðŸ/u.test(value)
    || /(?:[\p{L}\p{N}]\?+[\p{L}\p{N}]|(?:^|\s)\?(?=[\p{L}])|[\p{L}][?.]?\?\s+(?=\p{Ll}))/u.test(value);
}

function normalizeTranslation(value) {
  return value.trim().replace(/[ \t]{2,}/g, " ");
}
function invalidTranslation(locale, key, value) {
  return typeof value !== "string" || !value.trim() || isCorrupted(value) || isMalformed(key, value)
    || value === key && !sharedCopy[locale].includes(key)
    || [...key.matchAll(/\{\{\w+\}\}/g)].some(([marker]) => !value.includes(marker));
}
mkdirSync(directory, { recursive: true });
const keys = [...messages].sort((a, b) => a.localeCompare(b, "en") || (a < b ? -1 : 1));
const en = Object.fromEntries(keys.map(key => [key, key]));
if (args.has("--check")) {
  for (const locale of ["en", ...locales]) {
    const data = read(catalog(locale));
    const missing = keys.filter(key => typeof data[key] !== "string" || !data[key]);
    const stale = Object.keys(data).filter(key => !Object.hasOwn(en, key));
    const broken = keys.filter(key => [...key.matchAll(/\{\{\w+\}\}/g)].some(([marker]) => !data[key]?.includes(marker)));
    const malformed = locale === "en" ? [] : keys.filter(key => isMalformed(key, data[key]));
    const corrupted = Object.entries(data).filter(([key, value]) => isCorrupted(key) || typeof value === "string" && isCorrupted(value)).map(([key]) => key);
    const untranslated = locale === "en" ? [] : keys.filter(key => data[key] === key && !sharedCopy[locale].includes(key));
    const damagedOverrides = locale === "en" ? [] : Object.entries(reviewed[locale])
      .filter(([key, value]) => typeof value !== "string" || !value.trim() || isCorrupted(key) || isCorrupted(value))
      .map(([key]) => key);
    const spacing = locale === "en" ? [] : keys.filter(key =>
      typeof data[key] === "string" && normalizeTranslation(data[key]) !== data[key]);
    if (missing.length || stale.length || broken.length || malformed.length || spacing.length ||
        corrupted.length || untranslated.length || damagedOverrides.length) {
      console.error(locale, { missing, stale, broken, malformed, spacing, corrupted, untranslated, damagedOverrides });
      process.exitCode = 1;
    }
  }
  if (JSON.stringify(read(directory + "/content-index.json")) !== JSON.stringify(content)) {
    console.error("Localized content index is out of date.");
    process.exitCode = 1;
  }
  if (!process.exitCode) console.log(keys.length + " strings in each locale.");
} else {
  save(catalog("en"), en);
  save(directory + "/content-index.json", content);
  if (args.has("--translate")) {
    const tool = resolve(".wix/localization-tools/node_modules/@huggingface/transformers/dist/transformers.node.mjs");
    const { env, pipeline } = await import(pathToFileURL(tool).href);
    env.cacheDir = "./.wix/localization-models";
    mkdirSync(env.cacheDir, { recursive: true });
    for (const locale of locales.filter(locale => !args.has("--fr") && !args.has("--es") || args.has("--" + locale))) {
      const modelId = models[locale];
      const checkpointFile = env.cacheDir + "/" + modelId.replace("/", "-") + "-greedy.json";
      const previous = {
        ...(existsSync(checkpointFile) ? read(checkpointFile) : {}),
        ...reviewed[locale],
      };
      const data = {
        ...Object.fromEntries(Object.entries(previous).filter(([key, value]) => !invalidTranslation(locale, key, value))),
        ...(existsSync(catalog(locale)) ? read(catalog(locale)) : {}),
      };
      const pending = keys.filter(key => !Object.hasOwn(data, key));
      const checkpoint = (destination) => save(
        destination, Object.fromEntries(keys.filter(k => typeof data[k] === "string").map(k => [k, normalizeTranslation(data[k])])),
      );
      const publish = () => {
        const invalid = keys.filter(key => invalidTranslation(locale, key, data[key]));
        if (invalid.length) {
          throw new Error(locale + " translations need review before saving: " + JSON.stringify(invalid));
        }
        checkpoint(catalog(locale));
      };
      if (pending.length === 0) { publish(); continue; }
      console.log(locale + ": translating " + pending.length + " missing strings");
      const model = await pipeline("translation", modelId, {
        dtype: "q8", session_options: { intraOpNumThreads: 4 },
      });
      const memo = new Map();
      for (let index = 0; index < pending.length; index += 16) {
        const batch = pending.slice(index, index + 16);
        // Keep identifiers and interpolation tokens byte-for-byte while preserving surrounding whitespace.
        const pieces = batch.map(key => key.split(new RegExp("(" + protectedText.source + ")", "gu"))
          .flatMap((part, index) => index % 2
            ? [{ part, protected: true }]
            : [...sentenceBoundaries.segment(part)].flatMap(({ segment }) =>
              (segment.match(/.{1,380}(?:\s|$)|\S+/gs) ?? []).map(piece => ({ part: piece, protected: false })),
            )));
        const work = [...new Set(pieces.flatMap(parts => parts.filter(item => !item.protected && /\p{L}/u.test(item.part))
          .map(item => item.part.trim())))]
          .filter(value => !memo.has(value)).sort((a, b) => a.length - b.length);
        for (let offset = 0; offset < work.length; offset += 12) {
          const group = work.slice(offset, offset + 12);
          const inputs = locale === "es" ? group.map(value => value.replace(/\bEmbark on\b/g, "Begin")) : group;
          const outputs = await model(inputs, {
            max_new_tokens: Math.max(24, Math.ceil(group.at(-1).length / 3) + 15),
            num_beams: 1,
          });
          group.forEach((value, i) => memo.set(value, outputs[i].translation_text || value));
        }
        batch.forEach((key, i) => {
          data[key] = pieces[i].map(({ part, protected: preserve }) => preserve || !/\p{L}/u.test(part) ? part :
            part.replace(/\S(?:[\s\S]*\S)?/, () => memo.get(part.trim()))).join("") || key;
        });
        checkpoint(checkpointFile);
        if (index % 160 === 0) console.log(locale + ": " + Math.min(index + batch.length, pending.length) + "/" + pending.length);
      }
      await model.dispose();
      publish();
    }
  }
}
