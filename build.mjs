// 静的フォールバック（noscript向け一覧）とJSON-LDを data.js から生成する。
// 実行: node build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";

const dataSrc = readFileSync(new URL("./data.js", import.meta.url), "utf8");
const ctx = {};
vm.createContext(ctx);
vm.runInContext(dataSrc + ";this.__d = IME_DATA;", ctx);
const data = ctx.__d;

const esc = (s) =>
  String(s ?? "")
    .replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const items = data.filter((d) => d.name);
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "日本語IMEまとめリスト",
  url: "https://raruasu.github.io/ja-ime-list/",
  numberOfItems: items.length,
  itemListElement: items.map((d, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: d.name,
    ...(d.url ? { url: d.url } : {}),
  })),
};
const jsonLdBlock =
  '<script type="application/ld+json">\n' +
  JSON.stringify(jsonLd, null, 2).replace(/</g, "\\u003c") +
  "\n</script>";

const listHtml =
  "<ol>" +
  items
    .map((d) => {
      const name = d.url ? `<a href="${esc(d.url)}" rel="noopener">${esc(d.name)}</a>` : esc(d.name);
      const extra =
        (d.lang ? ` 言語:${esc(d.lang)}` : "") +
        (d.licenseUrl
          ? ` <a href="${esc(d.licenseUrl)}" rel="noopener">ライセンス${d.licenseDetail ? `（${esc(d.licenseDetail)}）` : ""} ↗</a>`
          : "") +
        (d.readmeUrl ? ` <a href="${esc(d.readmeUrl)}" rel="noopener">README ↗</a>` : "");
      return `<li>${name}${d.note ? " — " + esc(d.note) : ""}${extra}</li>`;
    })
    .join("") +
  "</ol>";

const htmlPath = new URL("./index.html", import.meta.url);
let html = readFileSync(htmlPath, "utf8");
html = html.replace(
  /<!-- STATIC:JSONLD:START -->[\s\S]*?<!-- STATIC:JSONLD:END -->/,
  `<!-- STATIC:JSONLD:START -->\n${jsonLdBlock}\n<!-- STATIC:JSONLD:END -->`
);
html = html.replace(
  /<!-- STATIC:LIST:START -->[\s\S]*?<!-- STATIC:LIST:END -->/,
  `<!-- STATIC:LIST:START --><p>JavaScript無効時の静的一覧（全${items.length}件）:</p>${listHtml}<!-- STATIC:LIST:END -->`
);
writeFileSync(htmlPath, html);
console.log(`static fallback + JSON-LD generated: ${items.length} items`);
