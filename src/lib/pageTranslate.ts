export type LanguageCode = "ES" | "EN" | "PT";

const originals = new WeakMap<Text, string>();
const cache = new Map<string, string>();

function shouldSkip(node: Text) {
  const parent = node.parentElement;
  if (!parent) return true;
  // .notranslate: no se traduce. [data-en]/[data-pt]: traducción fija (ver applyFixedTranslations).
  if (parent.closest("script, style, noscript, .notranslate, [data-en], [data-pt]")) return true;
  return !node.textContent?.trim();
}

function collectTextNodes(root: Node) {
  const nodes: Text[] = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return shouldSkip(node as Text) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    },
  });

  let current = walker.nextNode();
  while (current) {
    nodes.push(current as Text);
    current = walker.nextNode();
  }
  return nodes;
}

async function translateText(text: string, target: "en" | "pt") {
  const key = `${target}:${text}`;
  const cached = cache.get(key);
  if (cached) return cached;

  const url =
    "https://translate.googleapis.com/translate_a/single?client=gtx&sl=es&tl=" +
    target +
    "&dt=t&q=" +
    encodeURIComponent(text);
  const response = await fetch(url);
  if (!response.ok) return text;
  const data = (await response.json()) as Array<Array<[string]>>;
  const translated = data[0]?.map((part) => part[0]).join("") || text;
  cache.set(key, translated);
  return translated;
}

// Textos con traducción fija escrita a mano: <span data-en="..." data-pt="...">texto en español</span>.
// Evita errores del traductor automático en términos técnicos o nombres propios.
function applyFixedTranslations(code: LanguageCode) {
  document.querySelectorAll<HTMLElement>("[data-en], [data-pt]").forEach((element) => {
    if (!element.hasAttribute("data-original-text")) {
      element.setAttribute("data-original-text", element.textContent ?? "");
    }
    const value =
      code === "ES"
        ? element.getAttribute("data-original-text")
        : element.getAttribute(code === "EN" ? "data-en" : "data-pt");
    if (value) element.textContent = value;
  });
}

export function restoreSpanish() {
  applyFixedTranslations("ES");
  collectTextNodes(document.body).forEach((node) => {
    const original = originals.get(node);
    if (original) node.textContent = original;
  });
  document.querySelectorAll("[data-original-label]").forEach((element) => {
    const source = element.getAttribute("data-original-label");
    const textNode = [...element.childNodes].find((node) => node.nodeType === Node.TEXT_NODE);
    if (source && textNode) textNode.textContent = source;
  });
}

export async function translatePage(code: LanguageCode) {
  if (code === "ES") {
    restoreSpanish();
    document.documentElement.lang = "es";
    return;
  }

  const target = code === "EN" ? "en" : "pt";
  applyFixedTranslations(code);
  document.querySelectorAll("nav button, nav a").forEach((element) => {
    const text = element.childNodes.length
      ? [...element.childNodes]
          .filter((node) => node.nodeType === Node.TEXT_NODE)
          .map((node) => node.textContent?.trim())
          .join("")
      : element.textContent?.trim();
    if (text && !element.getAttribute("data-original-label")) {
      element.setAttribute("data-original-label", text);
    }
  });
  const nodes = collectTextNodes(document.body);
  const unique = new Map<string, Text[]>();

  nodes.forEach((node) => {
    const original = originals.get(node) ?? node.textContent ?? "";
    originals.set(node, original);
    const list = unique.get(original) ?? [];
    list.push(node);
    unique.set(original, list);
  });

  const entries = [...unique.entries()];
  const limit = 6;
  for (let index = 0; index < entries.length; index += limit) {
    const slice = entries.slice(index, index + limit);
    await Promise.all(
      slice.map(async ([text, textNodes]) => {
        const translated = await translateText(text, target);
        textNodes.forEach((node) => {
          node.textContent = translated;
        });
      }),
    );
  }

  // Nombres del menú de Tecport Chile: traducción fija, más natural que la automática.
  const labels: Record<string, string> =
    code === "EN"
      ? {
          "Compañía": "Company",
          Servicios: "Services",
          Representaciones: "Representations",
          "Servicios especiales": "Special services",
          Repuestos: "Spare parts",
          Contacto: "Contact",
          Denuncias: "Whistleblowing",
        }
      : {
          "Compañía": "Empresa",
          Servicios: "Serviços",
          Representaciones: "Representações",
          "Servicios especiales": "Serviços especiais",
          Repuestos: "Peças de reposição",
          Contacto: "Contato",
          Denuncias: "Denúncias",
        };

  document.querySelectorAll("nav button, nav a").forEach((element) => {
    const source = element.getAttribute("data-original-label");
    if (source && labels[source]) {
      const textNode = [...element.childNodes].find((node) => node.nodeType === Node.TEXT_NODE);
      if (textNode) textNode.textContent = labels[source];
    }
  });

  document.documentElement.lang = target;
}
