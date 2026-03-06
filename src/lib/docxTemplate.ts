import { saveAs } from "file-saver";
import PizZip from "pizzip";
import type { ConstanciaData, ImageOverrides } from "./types";

function normalizeFieldName(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^A-Za-z0-9_]/g, "")
    .toUpperCase();
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function getFieldMapping(data: ConstanciaData): Record<string, string> {
  return {
    N_DE_CONSTANCIA: data.numeroConstancia,
    EL_O_ELLA_: data.tratamiento,
    APELLIDOS_Y_NOMBRES_: data.nombresCompletos,
    IDENTIFICAD: data.identificado,
    DNI: data.dni,
    RUC: data.ruc,
    OBJETIVO_DE_CONTRATACION: data.objetivoContratacion,
    ORDEN_DE_COMPRA_N: data.ordenCompra,
    ORDEN_DE_COMPRA_NA: data.ordenCompra,
    FECHA_DE_ORDEN__DE_COMPRA: data.fechaOrdenCompra,
    INICIOPLAZO_DE_EJECUCION: data.plazoInicio,
    FINPLAZO_DE_EJECUCION: data.plazoFin,
    MONTO_CONTRATADO_EN_N: data.montoNumero,
    MONTO_CONTRATADO_EN_LETRAS: data.montoLetras,
    PENALIDAD_: data.penalidad,
    FECHA_: data.fecha,
    MES: data.mes,
    ANO: data.anio,
  };
}

function replaceMergeFields(xml: string, data: ConstanciaData): string {
  const mapping = getFieldMapping(data);
  const pattern = /MERGEFIELD\s+([^\\<]+?)(?:\s|<)/g;
  let result = xml;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(result)) !== null) {
    const fieldRaw = match[1].trim();
    const normalized = normalizeFieldName(fieldRaw);
    const value = mapping[normalized];
    if (value === undefined) continue;

    const afterField = match.index + match[0].length;
    const separateIndex = result.indexOf('fldCharType="separate"', afterField);
    if (separateIndex === -1) continue;

    const endIndex = result.indexOf('fldCharType="end"', separateIndex);
    if (endIndex === -1) continue;

    const textStartTag = result.indexOf("<w:t", separateIndex);
    if (textStartTag === -1 || textStartTag > endIndex) continue;

    const textOpenEnd = result.indexOf(">", textStartTag);
    if (textOpenEnd === -1 || textOpenEnd > endIndex) continue;

    const textClose = result.indexOf("</w:t>", textOpenEnd);
    if (textClose === -1 || textClose > endIndex) continue;

    result = `${result.slice(0, textOpenEnd + 1)}${escapeXml(value)}${result.slice(textClose)}`;
    pattern.lastIndex = textOpenEnd + 1 + value.length;
  }

  return result;
}

function replaceHeaderMotto(xml: string, lemaAnual: string): string {
  if (!xml.toLowerCase().includes("fortalecimiento")) return xml;

  const escapedMotto = escapeXml(lemaAnual);
  const quotePattern = /(<w:p[^>]*>[\s\S]*?fortalecimiento[\s\S]*?<w:t[^>]*>)([\s\S]*?)(<\/w:t>[\s\S]*?<\/w:p>)/i;
  return xml.replace(quotePattern, `$1${escapedMotto}$3`);
}

async function fileToUint8Array(file: File): Promise<Uint8Array> {
  const buffer = await file.arrayBuffer();
  return new Uint8Array(buffer);
}

export async function exportarDocxDesdePlantilla(
  data: ConstanciaData,
  images: ImageOverrides,
): Promise<void> {
  const templateBuffer = await fetch("/templates/CONSTANCIA_ejemplo.docx").then((r) => r.arrayBuffer());
  const zip = new PizZip(templateBuffer);

  const documentXml = zip.file("word/document.xml")?.asText();
  if (!documentXml) throw new Error("No se encontró word/document.xml en la plantilla.");
  zip.file("word/document.xml", replaceMergeFields(documentXml, data));

  const headerXml = zip.file("word/header1.xml")?.asText();
  if (headerXml) {
    zip.file("word/header1.xml", replaceHeaderMotto(headerXml, data.lemaAnual));
  }

  if (images.headerLogo) zip.file("word/media/image1.png", await fileToUint8Array(images.headerLogo));
  if (images.footerRight) zip.file("word/media/image2.png", await fileToUint8Array(images.footerRight));
  if (images.footerLeft) zip.file("word/media/image3.png", await fileToUint8Array(images.footerLeft));

  const blob = zip.generate({
    type: "blob",
    mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  });

  saveAs(blob, `constancia-${data.numeroConstancia || "sin-numero"}.docx`);
}
