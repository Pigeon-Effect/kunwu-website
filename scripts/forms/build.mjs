// Typesets the two application forms as fillable PDFs, in English and Chinese:
//   src/data/forms.ts (content) + scripts/forms/kunwu-form.sty (design) → public/forms/<form>-<lang>.pdf
//
//   npm run forms
//
// Needs XeLaTeX (MiKTeX or TeX Live with fontspec, xeCJK, hyperref, tikz, fancyhdr, lastpage, needspace).
// Not part of `npm run build`: the PDFs are committed, CI has no LaTeX.
// The fonts are the website's own – Source Serif 4 and Noto Serif SC from @fontsource – subset to the characters
// the forms use and written as OpenType files into the build folder (scripts/forms/.build/, not committed).
// Afterwards every PDF is checked: each answer of forms.ts must exist as a form field with the expected name.
import { execFileSync } from 'node:child_process';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import subsetFont from 'subset-font';
import { PDFDocument } from 'pdf-lib';
import { forms, pdfName, otherTextName, yesNoLabels, otherLabel, schoolName, stampLabel, dateLabel } from '../../src/data/forms.ts';

const root = fileURLToPath(new URL('../../', import.meta.url));
const here = fileURLToPath(new URL('./', import.meta.url));
const build = join(here, '.build');
const out = join(root, 'public', 'forms');
const fontsrc = join(root, 'node_modules', '@fontsource');
const langs = ['en', 'zh'];

// ---- LaTeX ---------------------------------------------------------------------------------------------------
const ESC = { '\\': '\\textbackslash{}', '{': '\\{', '}': '\\}', $: '\\$', '&': '\\&', '#': '\\#', '^': '\\textasciicircum{}', _: '\\_', '%': '\\%', '~': '\\textasciitilde{}' };
const esc = (s) => s.replace(/[\\{}$&#^_%~]/g, (c) => ESC[c]);

/** "If yes, please specify:" fits before its line when it is short */
const fitsInline = (label, lang) => (lang === 'zh' ? label.length <= 14 : label.length <= 34);

const details = (d, lang, indent) => {
  const label = esc(d.label[lang]);
  const lines = d.lines ?? 1;
  return lines === 1 && fitsInline(d.label[lang], lang)
    ? `\\kwinline{${indent}}{${label}}{${d.name}}`
    : `\\kwbelow{${indent}}{${label}}{${d.name}}{${lines}}`;
};

const options = (item, lang) => {
  const boxes = item.options.map((o) =>
    item.multiple ? `\\kwopt{${pdfName(item.name, o.value)}}{${esc(o.label[lang])}}` : `\\kwopt{${pdfName(item.name, o.value)}}{${esc(o.label[lang])}}`,
  );
  if (item.other) {
    const colon = lang === 'zh' ? '：' : ':';
    boxes.push(
      `\\mbox{\\kwbox{${pdfName(item.name, 'other')}}\\hspace{0.45em}${esc(otherLabel[lang])}${colon}\\hspace{0.4em}\\kwline{${otherTextName(item.name)}}{34mm}}`,
    );
  }
  return boxes.join('');
};

const widthOf = (item) => ({ 0.5: '\\kwhalf', 0.33: '\\kwthird' })[item.width] ?? '\\linewidth';

/** One item as LaTeX. `n` = its question number in a numbered section, or '' */
const itemTex = (item, lang, n) => {
  switch (item.kind) {
    case 'text':
      return `\\kwfield{${esc(item.label[lang])}}{${item.name}}{${widthOf(item)}}`;
    case 'lines':
      return n
        ? `\\kwqlines{${n}}{${esc(item.label[lang])}}{${item.name}}{${item.lines}}`
        : `\\kwlines{${esc(item.label[lang])}}{${item.name}}{${item.lines}}`;
    case 'choice': {
      const body = options(item, lang) + (item.details ? `\n${details(item.details, lang, n ? 1 : 0)}` : '');
      return n ? `\\kwq{${n}}{${esc(item.label[lang])}}{${body}}` : `\\kwchoicefield{${esc(item.label[lang])}}{${body}}{${widthOf(item)}}`;
    }
    case 'yesno': {
      const yes = `\\kwopt{${pdfName(item.name, 'yes')}}{${esc(yesNoLabels.yes[lang])}}`;
      const no = `\\kwopt{${pdfName(item.name, 'no')}}{${esc(yesNoLabels.no[lang])}}`;
      const boxes = item.order === 'no-yes' ? no + yes : yes + no;
      return `\\kwyesno{${n}}{${esc(item.label[lang])}}{${boxes}}` + (item.details ? `\n${details(item.details, lang, n ? 1 : 0)}` : '');
    }
    case 'confirm':
      return `\\kwconfirm{${item.name}}{${esc(item.label[lang])}}`;
    case 'note':
      return (
        `\\kwnote{${esc(item.text[lang])}}` +
        (item.list ? `\n\\begin{kwlist}\n${item.list.map((l) => `\\item ${esc(l[lang])}`).join('\n')}\n\\end{kwlist}` : '')
      );
    case 'sign':
      return item.stamp
        ? `\\kwsignstamp{${esc(item.label[lang])}}{${esc(dateLabel[lang])}}{${item.date}}{${esc(stampLabel[lang])}}`
        : `\\kwsign{${esc(item.label[lang])}}{${esc(dateLabel[lang])}}{${item.date}}`;
  }
  throw new Error(`Unknown item kind ${item.kind}`);
};

/** Items in rows: fields of a half or a third of the column stand side by side */
const sectionTex = (section, lang) => {
  const out = [];
  let n = 0;
  const items = section.items;
  const part = (it) => (it && (it.kind === 'text' || it.kind === 'choice') && it.width && it.width < 1 ? it.width : 0);
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const numbered = section.numbered && ['choice', 'yesno', 'lines'].includes(item.kind);
    if (numbered) n++;
    if (part(item) && part(items[i + 1])) {
      const row = [item];
      let sum = part(item);
      while (part(items[i + 1]) && sum + part(items[i + 1]) <= 1.01) sum += part(items[++i]), row.push(items[i]);
      out.push(`\\kwrow{${row.map((it) => itemTex(it, lang, '')).join('\\hfill')}}`);
    } else if (item.kind === 'text' || (item.kind === 'choice' && !numbered)) {
      out.push(`\\kwrow{${itemTex(item, lang, '')}}`);
    } else {
      out.push(itemTex(item, lang, numbered ? String(n) : ''));
    }
  }
  return `\\kwsection{${esc(section.title[lang])}}\n${out.join('\n')}`;
};

const place = { en: 'Heze, Shandong, China', zh: '中国山东菏泽' };

const documentTex = (form, lang) => {
  const school = lang === 'zh' ? `${schoolName.zh}\\quad ${schoolName.en}\\quad ${place.zh}` : `${schoolName.zh}\\quad ${schoolName.en}\\quad ${place.en}`;
  return `% Generated by scripts/forms/build.mjs from src/data/forms.ts – do not edit; run \`npm run forms\`.
\\documentclass[10pt]{article}
\\usepackage[${lang}]{kunwu-form}
\\hypersetup{pdftitle={${esc(form.title[lang])} – ${esc(schoolName[lang])}},pdfauthor={${esc(schoolName[lang])}},pdflang={${lang === 'zh' ? 'zh-Hans' : 'en'}}}
\\kwfooter{${esc(schoolName[lang])}\\quad ${esc(form.title[lang])}}
\\begin{document}
\\begin{Form}
\\kwhead{${school}}{${esc(form.title[lang])}}{${form.subtitle ? esc(form.subtitle[lang]) : ''}}
${form.sections.map((s) => sectionTex(s, lang)).join('\n\n')}
\\end{Form}
\\end{document}
`;
};

// ---- the fields every PDF must have --------------------------------------------------------------------------
const expectedFields = (form) => {
  const names = [];
  for (const s of form.sections)
    for (const it of s.items) {
      if (it.kind === 'text' || it.kind === 'lines' || it.kind === 'confirm') names.push(it.name);
      if (it.kind === 'choice') {
        names.push(...it.options.map((o) => pdfName(it.name, o.value)));
        if (it.other) names.push(pdfName(it.name, 'other'), otherTextName(it.name));
      }
      if (it.kind === 'yesno') names.push(pdfName(it.name, 'yes'), pdfName(it.name, 'no'));
      if ((it.kind === 'choice' || it.kind === 'yesno') && it.details) names.push(it.details.name);
      if (it.kind === 'sign') names.push(it.date);
    }
  return names;
};

// ---- fonts ---------------------------------------------------------------------------------------------------
const CJK = /[·–—‘’“”…⺀-鿿豈-﫿︰-﹏＀-￯]/u;

const makeFonts = async (texts) => {
  const all = texts.join('');
  const ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('');
  const latin = [...new Set(ascii + '–—‘’“”…·' + all.replace(/[⺀-鿿豈-﫿︰-﹏＀-￯]/gu, ''))].join('');
  const cjk = [...new Set([...all].filter((c) => CJK.test(c)))].join('') + ' \u00a0\u3000';
  const serif = await readFile(join(fontsrc, 'source-serif-4', 'files', 'source-serif-4-latin-400-normal.woff2'));
  const han = await readFile(join(fontsrc, 'noto-serif-sc', 'files', 'noto-serif-sc-chinese-simplified-400-normal.woff2'));
  await writeFile(join(build, 'SourceSerif4-Regular.otf'), await subsetFont(serif, latin, { targetFormat: 'sfnt' }));
  await writeFile(join(build, 'NotoSerifSC-Regular.otf'), await subsetFont(han, cjk, { targetFormat: 'sfnt' }));
};

// ---- run -----------------------------------------------------------------------------------------------------
await mkdir(build, { recursive: true });
await mkdir(out, { recursive: true });
await copyFile(join(here, 'kunwu-form.sty'), join(build, 'kunwu-form.sty'));

const jobs = forms.flatMap((form) => langs.map((lang) => ({ form, lang, job: `${form.file}-${lang}`, tex: documentTex(form, lang) })));
await makeFonts(jobs.map((j) => j.tex));

let failed = false;
for (const { form, job, tex } of jobs) {
  await writeFile(join(build, `${job}.tex`), tex);
  try {
    // twice: the page count in the footer ("1 / 2") comes from the first run
    for (let run = 0; run < 2; run++) {
      execFileSync('xelatex', ['-interaction=nonstopmode', '-halt-on-error', `${job}.tex`], { cwd: build, stdio: 'pipe' });
    }
  } catch (e) {
    const log = await readFile(join(build, `${job}.log`), 'utf8').catch(() => String(e));
    console.error(`✗ ${job}: XeLaTeX failed\n${log.split('\n').filter((l) => l.startsWith('!') || /^l\.\d+/.test(l)).slice(0, 12).join('\n')}`);
    failed = true;
    continue;
  }
  const pdfBytes = await readFile(join(build, `${job}.pdf`));
  await writeFile(join(out, `${job}.pdf`), pdfBytes);

  const pdf = await PDFDocument.load(pdfBytes);
  const have = new Set(pdf.getForm().getFields().map((f) => f.getName()));
  const missing = expectedFields(form).filter((n) => !have.has(n));
  const missingGlyphs = (await readFile(join(build, `${job}.log`), 'utf8')).match(/Missing character: There is no .+? in font/g) ?? [];
  if (missing.length) failed = true;
  console.log(
    `${missing.length ? '✗' : '✓'} public/forms/${job}.pdf – ${pdf.getPageCount()} pages, ${have.size} fields` +
      (missing.length ? `; missing fields: ${missing.join(', ')}` : '') +
      (missingGlyphs.length ? `; ${missingGlyphs.length} missing glyph(s): ${[...new Set(missingGlyphs)].join(' | ')}` : ''),
  );
}
if (failed) process.exit(1);
