import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const ROOT = path.resolve(path.dirname(__filename), "..");

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatInline(text) {
  // Protect inline code spans first
  const codeSpans = [];
  let out = text.replace(/`([^`]+)`/g, (_, code) => {
    const idx = codeSpans.length;
    codeSpans.push(`<code>${escapeHtml(code)}</code>`);
    return `@@INLINE_CODE_${idx}@@`;
  });

  // Preserve safe inline HTML tags used in <summary><strong>...</strong></summary>
  const htmlTags = [];
  out = out.replace(/<\/?(strong|em|br)\s*\/?>/gi, (tag) => {
    const idx = htmlTags.length;
    htmlTags.push(tag);
    return `@@SAFE_TAG_${idx}@@`;
  });

  out = escapeHtml(out);

  // Links [label](url)
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  // Bold **text** (non-greedy so nested *italic* inside **bold** renders cleanly)
  out = out.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  // Italic *text*
  out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");

  out = out.replace(/@@SAFE_TAG_(\d+)@@/g, (_, i) => htmlTags[Number(i)]);
  out = out.replace(/@@INLINE_CODE_(\d+)@@/g, (_, i) => codeSpans[Number(i)]);
  return out;
}

function markdownToHtml(md) {
  const normalized = md.replace(/\r\n/g, "\n");
  const lines = normalized.split("\n");
  const html = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code blocks (including mermaid)
    const fenceMatch = trimmed.match(/^```(\w*)$/);
    if (fenceMatch) {
      const lang = fenceMatch[1].toLowerCase();
      i++;
      const buf = [];
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        buf.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++; // skip closing ```
      if (lang === "mermaid") {
        html.push(`<div class="mermaid-box"><pre class="mermaid">${escapeHtml(buf.join("\n"))}</pre></div>`);
      } else {
        html.push(`<pre><code class="lang-${lang}">${escapeHtml(buf.join("\n"))}</code></pre>`);
      }
      continue;
    }

    // Raw <details> block
    if (trimmed.startsWith("<details")) {
      const innerLines = [];
      let summaryHtml = "<summary><strong>Ver resposta</strong></summary>";
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("</details>")) {
        const l = lines[i].trim();
        if (l.startsWith("<summary>") && l.endsWith("</summary>")) {
          const inner = l.replace(/^<summary>|<\/summary>$/g, "");
          summaryHtml = `<summary>${formatInline(inner)}</summary>`;
        } else {
          innerLines.push(lines[i]);
        }
        i++;
      }
      if (i < lines.length) i++; // skip </details>
      html.push(`<details>${summaryHtml}${markdownToHtml(innerLines.join("\n"))}</details>`);
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(trimmed)) {
      html.push("<hr />");
      i++;
      continue;
    }

    // Headings
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      html.push(`<h${level}>${formatInline(headingMatch[2])}</h${level}>`);
      i++;
      continue;
    }

    // GFM Table
    if (trimmed.startsWith("|") && i + 1 < lines.length && /^\|\s*:?-+/.test(lines[i + 1].trim())) {
      const parseRow = (rowStr) =>
        rowStr
          .trim()
          .replace(/^\||\|$/g, "")
          .split("|")
          .map((c) => formatInline(c.trim()));

      const headers = parseRow(lines[i]);
      i += 2; // skip header + separator
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(parseRow(lines[i]));
        i++;
      }
      const thead = `<thead><tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>`;
      const tbody = `<tbody>${rows
        .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`)
        .join("")}</tbody>`;
      html.push(`<div class="table-scroll"><table>${thead}${tbody}</table></div>`);
      continue;
    }

    // Blockquote
    if (trimmed.startsWith(">")) {
      const qLines = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        qLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      html.push(`<blockquote>${markdownToHtml(qLines.join("\n"))}</blockquote>`);
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(formatInline(lines[i].trim().replace(/^[-*]\s+/, "")));
        i++;
      }
      html.push(`<ul>${items.map((it) => `<li>${it}</li>`).join("")}</ul>`);
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(formatInline(lines[i].trim().replace(/^\d+\.\s+/, "")));
        i++;
      }
      html.push(`<ol>${items.map((it) => `<li>${it}</li>`).join("")}</ol>`);
      continue;
    }

    // Paragraph (collect consecutive text lines)
    const pLines = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith("```") &&
      !lines[i].trim().startsWith(">") &&
      !lines[i].trim().startsWith("|") &&
      !lines[i].trim().startsWith("<details") &&
      !/^---+$/.test(lines[i].trim()) &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      const hasHardBreak = /\s{2,}$/.test(lines[i]);
      pLines.push(formatInline(lines[i].trim()) + (hasHardBreak ? "<br />" : ""));
      i++;
    }
    html.push(`<p>${pLines.join(" ")}</p>`);
  }

  return html.join("\n");
}

function generateReadableMirrors(glossary, exams) {
  // 1. glossario/GLOSSARIO.md
  let gMd = `# Glossário Bilíngue de IA (Português ↔ Inglês de Mercado)\n\n`;
  gMd += `> Este arquivo é sincronizado automaticamente a partir de \`glossario/termos.json\`.\n\n`;
  for (const t of glossary) {
    gMd += `## **${t.en}** — *${t.pt}*\n`;
    gMd += `- **Pronúncia aproximada:** \`${t.pronunciation}\` | **Módulo:** ${t.module}\n`;
    gMd += `- **Em uma frase:** ${t.short}\n`;
    gMd += `- **Detalhe de mercado:** ${t.detail}\n`;
    gMd += `- **Exemplo prático:** ${t.example}\n\n---\n\n`;
  }
  fs.writeFileSync(path.join(ROOT, "glossario", "GLOSSARIO.md"), gMd, "utf8");

  // 2. provas/<id>-prova.md
  for (const ex of Object.values(exams)) {
    let pMd = `# ${ex.title}\n\n> ${ex.description}\n> **Nota mínima recomendada:** ${ex.passingScore}%\n\n---\n\n`;
    ex.questions.forEach((q, idx) => {
      pMd += `### Questão ${idx + 1} *(${q.subskill})*\n\n${q.question}\n\n`;
      q.options.forEach((opt, oi) => {
        pMd += `- **${String.fromCharCode(65 + oi)})** ${opt}\n`;
      });
      pMd += `\n<details>\n<summary><strong>Ver gabarito e explicação</strong></summary>\n\n`;
      pMd += `**Resposta correta: ${String.fromCharCode(65 + q.correctIndex)}**\n\n${q.explanation}\n\n</details>\n\n---\n\n`;
    });
    fs.writeFileSync(path.join(ROOT, "provas", `${ex.id}-prova.md`), pMd, "utf8");
  }
}

function build() {
  const curriculum = JSON.parse(fs.readFileSync(path.join(ROOT, "livro", "curriculum.json"), "utf8"));
  const glossary = JSON.parse(fs.readFileSync(path.join(ROOT, "glossario", "termos.json"), "utf8"));

  // Load chapters
  const chapters = {};
  for (const mod of curriculum.modules) {
    if (!mod.chapters) continue;
    for (const ch of mod.chapters) {
      const fullPath = path.join(ROOT, ch.file);
      if (fs.existsSync(fullPath)) {
        const md = fs.readFileSync(fullPath, "utf8");
        chapters[`${mod.id}/${ch.id}`] = markdownToHtml(md);
      }
    }
  }

  // Load exams
  const exams = {};
  const provasDir = path.join(ROOT, "provas");
  if (fs.existsSync(provasDir)) {
    for (const file of fs.readdirSync(provasDir)) {
      if (file.endsWith(".json")) {
        const ex = JSON.parse(fs.readFileSync(path.join(provasDir, file), "utf8"));
        exams[ex.id] = ex;
      }
    }
  }

  // Load doubts
  const doubts = [];
  const duvidasDir = path.join(ROOT, "duvidas");
  if (fs.existsSync(duvidasDir)) {
    const files = fs
      .readdirSync(duvidasDir)
      .filter((f) => f.endsWith(".md"))
      .sort()
      .reverse();
    for (const file of files) {
      const md = fs.readFileSync(path.join(duvidasDir, file), "utf8").replace(/\r\n/g, "\n");
      const titleMatch = md.match(/^#\s+(.+)$/m);
      const dateMatch = md.match(/\*\*Data:\*\*\s*(.+)/i);
      const modMatch = md.match(/\*\*M[óo]dulo Relacionado:\*\*\s*(.+)/i);
      const qMatch = md.match(/##\s+Pergunta\s*\n+([\s\S]*?)(?=\n##\s+|\n*$)/i);

      const title = titleMatch ? titleMatch[1].trim() : file.replace(/\.md$/, "");
      const date = dateMatch ? dateMatch[1].trim() : "";
      const moduleName = modMatch ? modMatch[1].trim() : "Geral";
      const question = qMatch ? qMatch[1].trim().replace(/\n+/g, " ") : title;

      doubts.push({
        id: file.replace(/\.md$/, ""),
        title,
        date,
        module: moduleName,
        question,
        html: markdownToHtml(md)
      });
    }
  }

  generateReadableMirrors(glossary, exams);

  // Write static output to docs/
  const docsDir = path.join(ROOT, "docs");
  const assetsDir = path.join(docsDir, "assets");
  const docsIconsDir = path.join(docsDir, "icons");
  fs.mkdirSync(assetsDir, { recursive: true });
  fs.mkdirSync(docsIconsDir, { recursive: true });

  const buildId = Date.now().toString(36);
  let indexHtml = fs.readFileSync(path.join(ROOT, "web", "index.html"), "utf8");
  indexHtml = indexHtml
    .replace("./assets/style.css", `./assets/style.css?v=${buildId}`)
    .replace("./assets/course-data.js", `./assets/course-data.js?v=${buildId}`)
    .replace("./assets/app.js", `./assets/app.js?v=${buildId}`);
  fs.writeFileSync(path.join(docsDir, "index.html"), indexHtml, "utf8");
  fs.copyFileSync(path.join(ROOT, "web", "style.css"), path.join(assetsDir, "style.css"));
  fs.copyFileSync(path.join(ROOT, "web", "app.js"), path.join(assetsDir, "app.js"));
  fs.writeFileSync(path.join(docsDir, ".nojekyll"), "", "utf8");

  const webIconsDir = path.join(ROOT, "web", "icons");
  if (fs.existsSync(webIconsDir)) {
    for (const iconFile of fs.readdirSync(webIconsDir)) {
      fs.copyFileSync(path.join(webIconsDir, iconFile), path.join(docsIconsDir, iconFile));
    }
  }

  const manifest = {
    id: "./",
    name: "TutorIA",
    short_name: "TutorIA",
    description: "TutorIA — Livro didático de IA, glossário bilíngue PT/EN, caderno de dúvidas, Tutor IA e provas.",
    start_url: "./index.html",
    scope: "./",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#0b1120",
    theme_color: "#0b1120",
    icons: [
      {
        src: "./icons/icon-192.png?v=3",
        sizes: "192x192",
        type: "image/png",
        purpose: "any"
      },
      {
        src: "./icons/icon-512.png?v=3",
        sizes: "512x512",
        type: "image/png",
        purpose: "any"
      },
      {
        src: "./icons/icon-512.png?v=3",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable"
      }
    ]
  };
  fs.writeFileSync(path.join(docsDir, "manifest.json"), JSON.stringify(manifest, null, 2), "utf8");

  const cacheVersion = `tutoria-${buildId}`;
  const swCode = `const CACHE_NAME = "${cacheVersion}";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json?v=3",
  "./assets/style.css?v=${buildId}",
  "./assets/app.js?v=${buildId}",
  "./assets/course-data.js?v=${buildId}",
  "./icons/icon-192.png?v=3",
  "./icons/icon-512.png?v=3"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const isSameOrigin = new URL(event.request.url).origin === self.location.origin;
  const reqInit = isSameOrigin ? { cache: "no-cache" } : undefined;
  event.respondWith(
    fetch(event.request, reqInit)
      .then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
`;
  fs.writeFileSync(path.join(docsDir, "sw.js"), swCode, "utf8");

  const payload = { curriculum, chapters, glossary, exams, doubts };
  fs.writeFileSync(
    path.join(assetsDir, "course-data.js"),
    `window.COURSE_DATA = ${JSON.stringify(payload)};\n`,
    "utf8"
  );

  console.log(
    `Build concluído com sucesso! ${Object.keys(chapters).length} capítulos, ${glossary.length} termos, ${Object.keys(exams).length} prova(s), ${doubts.length} ficha(s) de dúvida compilados em docs/.`
  );
}

build();
