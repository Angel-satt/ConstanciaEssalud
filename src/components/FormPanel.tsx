import type { ChangeEvent } from "react";
import type { ConstanciaData, ImageOverrides } from "../lib/types";

interface FormPanelProps {
  data: ConstanciaData;
  images: ImageOverrides;
  onChange: <K extends keyof ConstanciaData>(key: K, value: ConstanciaData[K]) => void;
  onImageChange: (key: keyof ImageOverrides, file?: File) => void;
  onLoadSample: () => void;
  onClear: () => void;
}

function toFile(event: ChangeEvent<HTMLInputElement>): File | undefined {
  return event.target.files?.[0];
}

export function FormPanel({ data, images, onChange, onImageChange, onLoadSample, onClear }: FormPanelProps) {
  return (
    <section className="panel">
      <h2>Datos de la constancia</h2>

      <div className="fields-grid">
        <label>
          N° de constancia
          <input value={data.numeroConstancia} onChange={(e) => onChange("numeroConstancia", e.target.value)} />
        </label>

        <label>
          el o ella
          <input
            list="tratamiento-options"
            value={data.tratamiento}
            onChange={(e) => onChange("tratamiento", e.target.value)}
            placeholder="la Srta / el Sr"
          />
          <datalist id="tratamiento-options">
            <option value="la Srta" />
            <option value="el Sr" />
          </datalist>
        </label>

        <label>
          IDENTIFICAD@
          <select value={data.identificado} onChange={(e) => onChange("identificado", e.target.value as ConstanciaData["identificado"])}>
            <option value="IDENTIFICADA">IDENTIFICADA</option>
            <option value="IDENTIFICADO">IDENTIFICADO</option>
          </select>
        </label>

        <label>
          APELLIDOS Y NOMBRES
          <input value={data.nombresCompletos} onChange={(e) => onChange("nombresCompletos", e.target.value.toUpperCase())} />
        </label>

        <label>
          DNI
          <input value={data.dni} onChange={(e) => onChange("dni", e.target.value)} />
        </label>

        <label>
          RUC
          <input value={data.ruc} onChange={(e) => onChange("ruc", e.target.value)} />
        </label>

        <label className="full-width">
          OBJETIVO DE CONTRATACION
          <textarea value={data.objetivoContratacion} onChange={(e) => onChange("objetivoContratacion", e.target.value.toUpperCase())} rows={3} />
        </label>

        <label>
          Orden de Compra N°
          <input value={data.ordenCompra} onChange={(e) => onChange("ordenCompra", e.target.value)} />
        </label>

        <label>
          Fecha de Orden de Compra
          <input value={data.fechaOrdenCompra} onChange={(e) => onChange("fechaOrdenCompra", e.target.value)} placeholder="dd.mm.aaaa" />
        </label>

        <label>
          (INICIO) Plazo de Ejecucion
          <input value={data.plazoInicio} onChange={(e) => onChange("plazoInicio", e.target.value)} placeholder="dd.mm.aaaa" />
        </label>

        <label>
          (FIN) Plazo de Ejecucion
          <input value={data.plazoFin} onChange={(e) => onChange("plazoFin", e.target.value)} placeholder="dd.mm.aaaa" />
        </label>

        <label>
          Monto contratado en N°
          <input value={data.montoNumero} onChange={(e) => onChange("montoNumero", e.target.value)} placeholder="3400 o 3400.50" />
        </label>

        <label>
          Monto contratado en LETRAS
          <input value={data.montoLetras} readOnly />
        </label>

        <label>
          Penalidad
          <input value={data.penalidad} onChange={(e) => onChange("penalidad", e.target.value)} />
        </label>

        <label>
          FECHA
          <input value={data.fecha} onChange={(e) => onChange("fecha", e.target.value)} />
        </label>

        <label>
          MES
          <input value={data.mes} onChange={(e) => onChange("mes", e.target.value)} />
        </label>

        <label>
          ANO
          <input value={data.anio} onChange={(e) => onChange("anio", e.target.value)} />
        </label>

        <label className="full-width">
          Texto de ano en encabezado (editable)
          <input value={data.lemaAnual} onChange={(e) => onChange("lemaAnual", e.target.value)} />
        </label>
      </div>

      <h3>Imagenes (encabezado y pie)</h3>
      <div className="fields-grid">
        <label>
          Encabezado (logo)
          <input type="file" accept="image/*" onChange={(e) => onImageChange("headerLogo", toFile(e))} />
          <small>{images.headerLogo?.name ?? "Usando plantilla"}</small>
        </label>

        <label>
          Pie izquierda
          <input type="file" accept="image/*" onChange={(e) => onImageChange("footerLeft", toFile(e))} />
          <small>{images.footerLeft?.name ?? "Usando plantilla"}</small>
        </label>

        <label>
          Pie derecha
          <input type="file" accept="image/*" onChange={(e) => onImageChange("footerRight", toFile(e))} />
          <small>{images.footerRight?.name ?? "Usando plantilla"}</small>
        </label>
      </div>

      <div className="row-actions">
        <button type="button" onClick={onLoadSample}>Cargar ejemplo</button>
        <button type="button" onClick={onClear}>Limpiar</button>
      </div>
    </section>
  );
}
