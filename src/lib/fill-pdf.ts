/**
 * Fills one of the school's PDF forms (public/forms/, made by `npm run forms`) with the answers given on the
 * website – in the browser, nothing is sent anywhere.
 *
 * The answers are drawn onto the form's own lines and boxes, then the form fields are removed: the result is a
 * plain document to print and sign. Text goes in Helvetica (a standard PDF font, nothing to download); text it
 * cannot encode – Chinese, Cyrillic … – is set by the browser with the system's fonts (`Raster`) and placed as
 * an image on the same lines.
 *
 * Loaded on demand (dynamic import) by FormFill.astro, together with pdf-lib.
 */
import { LineCapStyle, PDFCheckBox, PDFDict, PDFDocument, PDFName, PDFTextField, StandardFonts, rgb } from 'pdf-lib';
import type { PDFFont, PDFPage } from 'pdf-lib';

/** PDF field name → text, or whether the box is ticked */
export type Answers = Record<string, string | boolean>;

/** Sets text the standard font cannot encode, as a PNG */
export interface Raster {
  /** width of `text` at `size` pt, in pt */
  measure(text: string, size: number): number;
  /** an image of `width` × `height` pt with `lines` at `baselines` (pt from the top), `size` pt */
  render(lines: string[], baselines: number[], size: number, width: number, height: number): Promise<Uint8Array>;
}

export interface FillOptions {
  /** multi-line fields: field name → number of written lines (the field covers them all) */
  lines?: Record<string, number>;
  raster?: Raster;
}

const INK = rgb(0x1c / 255, 0x1b / 255, 0x19 / 255);
const SIZE = 10;
const MIN_SIZE = 7;
/** the text stands this far above its line */
const LIFT = 4;
const HAN = /[⺀-鿿豈-﫿︰-﹏＀-￯]/u;

/** Breaks text into lines no wider than `max`: between words, and between any two Chinese characters */
export const wrap = (text: string, max: number, measure: (s: string) => number): string[] => {
  const out: string[] = [];
  for (const paragraph of text.split(/\r?\n/)) {
    const tokens = paragraph.match(/[⺀-鿿豈-﫿︰-﹏＀-￯]|\s+|[^\s⺀-鿿豈-﫿︰-﹏＀-￯]+/gu) ?? [''];
    let line = '';
    for (const token of tokens) {
      const next = line + token;
      if (line && !/^\s+$/.test(token) && measure(next.trimEnd()) > max) {
        out.push(line.trimEnd());
        line = /^\s+$/.test(token) ? '' : token;
        // a single word wider than the line: cut it
        while (measure(line) > max && line.length > 1) {
          let cut = line.length - 1;
          while (cut > 1 && measure(line.slice(0, cut)) > max) cut--;
          out.push(line.slice(0, cut));
          line = line.slice(cut);
        }
      } else {
        line = next;
      }
    }
    out.push(line.trimEnd());
  }
  // no empty lines at the end
  while (out.length > 1 && !out[out.length - 1]) out.pop();
  return out;
};

const encodable = (font: PDFFont, text: string): boolean => {
  if (HAN.test(text)) return false;
  try {
    font.encodeText(text);
    return true;
  } catch {
    return false;
  }
};

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Lays out `text` over `n` lines of `box`, shrinking the type if it does not fit */
const layout = (text: string, box: Box, n: number, measure: (s: string, size: number) => number) => {
  const max = box.width - 2;
  let size = SIZE;
  let lines = wrap(text, max, (s) => measure(s, size));
  while (size > MIN_SIZE && (lines.length > n || (n === 1 && measure(lines[0] ?? '', size) > max))) {
    size -= 0.5;
    lines = n === 1 ? [text.replace(/\s+/g, ' ')] : wrap(text, max, (s) => measure(s, size));
  }
  if (n === 1) lines = [lines.join(' ')];
  // more lines than ruled: share the height evenly
  const pitch = box.height / Math.max(n, lines.length);
  const baselines = lines.map((_, i) => (i + 1) * pitch - LIFT * Math.min(1, pitch / (box.height / n)));
  return { size, lines, baselines };
};

const drawText = async (pdf: PDFDocument, page: PDFPage, font: PDFFont, text: string, box: Box, n: number, raster?: Raster) => {
  if (encodable(font, text)) {
    const { size, lines, baselines } = layout(text, box, n, (s, sz) => font.widthOfTextAtSize(s, sz));
    lines.forEach((line, i) => {
      page.drawText(line, { x: box.x + 1, y: box.y + box.height - baselines[i]!, size, font, color: INK });
    });
    return;
  }
  if (!raster) throw new Error('Text needs a raster renderer: ' + text.slice(0, 20));
  const { size, lines, baselines } = layout(text, box, n, (s, sz) => raster.measure(s, sz));
  const png = await pdf.embedPng(await raster.render(lines, baselines, size, box.width, box.height));
  page.drawImage(png, { x: box.x, y: box.y, width: box.width, height: box.height });
};

export async function fillPdf(template: ArrayBuffer | Uint8Array, answers: Answers, options: FillOptions = {}): Promise<Uint8Array> {
  const pdf = await PDFDocument.load(template);
  const form = pdf.getForm();
  const font = await pdf.embedFont(StandardFonts.Helvetica);

  // the page each field's widget lies on
  const pageOf = new Map<PDFDict, PDFPage>();
  for (const page of pdf.getPages()) {
    const annots = page.node.Annots();
    for (let i = 0; i < (annots?.size() ?? 0); i++) {
      const annot = annots!.lookup(i);
      if (annot instanceof PDFDict) pageOf.set(annot, page);
    }
  }

  const fields = form.getFields();
  for (const field of fields) {
    const value = answers[field.getName()];
    if (value === undefined || value === '' || value === false) continue;
    for (const widget of field.acroField.getWidgets()) {
      const page = pageOf.get(widget.dict);
      if (!page) continue;
      const box = widget.getRectangle();
      if (field instanceof PDFCheckBox && value === true) {
        // a tick, drawn – no font needed
        const { width: w, height: h } = box;
        page.drawSvgPath(`M ${0.16 * w} ${0.5 * h} L ${0.42 * w} ${0.8 * h} L ${0.92 * w} ${0.06 * h}`, {
          x: box.x,
          y: box.y + h,
          borderColor: INK,
          borderWidth: 1.1,
          borderLineCap: LineCapStyle.Round,
        });
      } else if (field instanceof PDFTextField && typeof value === 'string') {
        await drawText(pdf, page, font, value.trim(), box, options.lines?.[field.getName()] ?? 1, options.raster);
      }
    }
  }

  // the answers are part of the page now: drop the form fields (their widgets and the form itself)
  const WIDGET = PDFName.of('Widget');
  for (const page of pdf.getPages()) {
    const annots = page.node.Annots();
    if (!annots) continue;
    const keep = [];
    for (let i = 0; i < annots.size(); i++) {
      const annot = annots.lookup(i);
      if (!(annot instanceof PDFDict && annot.get(PDFName.of('Subtype')) === WIDGET)) keep.push(annots.get(i));
    }
    if (keep.length) page.node.set(PDFName.of('Annots'), pdf.context.obj(keep));
    else page.node.delete(PDFName.of('Annots'));
  }
  pdf.catalog.delete(PDFName.of('AcroForm'));
  return pdf.save({ updateFieldAppearances: false });
}

/** Raster for the browser: canvas text in the system's fonts, at print resolution */
export const canvasRaster = (fontFamily = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", "Noto Sans SC", sans-serif'): Raster => {
  const SCALE = 4; // px per pt ≈ 288 dpi
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;
  return {
    measure(text, size) {
      ctx.font = `${size * SCALE}px ${fontFamily}`;
      return ctx.measureText(text).width / SCALE;
    },
    async render(lines, baselines, size, width, height) {
      canvas.width = Math.ceil(width * SCALE);
      canvas.height = Math.ceil(height * SCALE);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = `${size * SCALE}px ${fontFamily}`;
      ctx.fillStyle = '#1c1b19';
      ctx.textBaseline = 'alphabetic';
      lines.forEach((line, i) => ctx.fillText(line, 1 * SCALE, baselines[i]! * SCALE));
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
      if (!blob) throw new Error('Canvas could not be encoded');
      return new Uint8Array(await blob.arrayBuffer());
    },
  };
};
