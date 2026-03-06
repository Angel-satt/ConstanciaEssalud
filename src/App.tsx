import { useEffect, useMemo, useRef, useState } from "react";
import { ActionsBar } from "./components/ActionsBar";
import { DocumentPreview } from "./components/DocumentPreview";
import { FormPanel } from "./components/FormPanel";
import { montoNumeroALetras } from "./lib/amountToWords";
import { defaultData, emptyData } from "./lib/defaultData";
import { exportarDocxDesdePlantilla } from "./lib/docxTemplate";
import { getPreviewImages } from "./lib/imageUtils";
import { exportarPdfDesdeVistaPrevia } from "./lib/pdfExport";
import type { ConstanciaData, ImageOverrides } from "./lib/types";

const requiredFields: Array<keyof ConstanciaData> = [
  "numeroConstancia",
  "nombresCompletos",
  "dni",
  "ruc",
  "objetivoContratacion",
  "ordenCompra",
  "fechaOrdenCompra",
  "plazoInicio",
  "plazoFin",
  "montoNumero",
  "montoLetras",
  "penalidad",
  "fecha",
  "mes",
  "anio",
];

function autoIdentificado(
  tratamiento: ConstanciaData["tratamiento"],
  prev: ConstanciaData["identificado"],
): ConstanciaData["identificado"] {
  const value = tratamiento.trim().toLowerCase();
  if (value === "la srta") return "IDENTIFICADA";
  if (value === "el sr") return "IDENTIFICADO";
  return prev;
}

function App() {
  const [data, setData] = useState<ConstanciaData>(defaultData);
  const [images, setImages] = useState<ImageOverrides>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const previewRef = useRef<HTMLDivElement>(null);

  const [imageUrls, setImageUrls] = useState<{ headerLogo?: string; footerLeft?: string; footerRight?: string }>({});

  useEffect(() => {
    const urls = {
      headerLogo: images.headerLogo ? URL.createObjectURL(images.headerLogo) : undefined,
      footerLeft: images.footerLeft ? URL.createObjectURL(images.footerLeft) : undefined,
      footerRight: images.footerRight ? URL.createObjectURL(images.footerRight) : undefined,
    };

    setImageUrls(urls);
    return () => {
      Object.values(urls).forEach((url) => {
        if (url) URL.revokeObjectURL(url);
      });
    };
  }, [images]);

  const previewImages = useMemo(() => getPreviewImages(images, imageUrls), [images, imageUrls]);

  const updateField = <K extends keyof ConstanciaData>(key: K, value: ConstanciaData[K]) => {
    setError("");
    setData((prev) => {
      if (key === "montoNumero") {
        return {
          ...prev,
          montoNumero: value as string,
          montoLetras: montoNumeroALetras(value as string),
        };
      }

      if (key === "tratamiento") {
        const tratamiento = value as ConstanciaData["tratamiento"];
        return {
          ...prev,
          tratamiento,
          identificado: autoIdentificado(tratamiento, prev.identificado),
        };
      }

      return { ...prev, [key]: value };
    });
  };

  const updateImage = (key: keyof ImageOverrides, file?: File) => {
    setImages((prev) => ({ ...prev, [key]: file }));
  };

  const validate = (): boolean => {
    const missing = requiredFields.filter((field) => !String(data[field] ?? "").trim());
    if (missing.length > 0) {
      setError(`Faltan campos obligatorios: ${missing.join(", ")}`);
      return false;
    }
    return true;
  };

  const onExportPdf = async () => {
    if (!previewRef.current || !validate()) return;
    setBusy(true);
    try {
      await exportarPdfDesdeVistaPrevia(previewRef.current, `constancia-${data.numeroConstancia || "sin-numero"}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo exportar PDF.");
    } finally {
      setBusy(false);
    }
  };

  const onExportDocx = async () => {
    if (!validate()) return;
    setBusy(true);
    try {
      await exportarDocxDesdePlantilla(data, images);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo exportar Word.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <h1>Generador de Constancias ESSALUD</h1>
        <p>Replica del formato base con vista previa en tiempo real y exportacion PDF/Word.</p>
      </header>

      <div className="layout-grid">
        <FormPanel
          data={data}
          images={images}
          onChange={updateField}
          onImageChange={updateImage}
          onLoadSample={() => {
            setData(defaultData);
            setError("");
          }}
          onClear={() => {
            setData(emptyData);
            setImages({});
            setError("");
          }}
        />

        <DocumentPreview data={data} images={previewImages} previewRef={previewRef} />
      </div>

      <ActionsBar onExportPdf={onExportPdf} onExportDocx={onExportDocx} disabled={busy} />

      {error && <p className="error-msg">{error}</p>}
    </div>
  );
}

export default App;
