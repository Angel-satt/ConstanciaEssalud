import type { RefObject } from "react";
import type { ConstanciaData, PreviewImageSources } from "../lib/types";
import { formatearMonedaPeru } from "../lib/amountToWords";

interface DocumentPreviewProps {
  data: ConstanciaData;
  images: PreviewImageSources;
  previewRef: RefObject<HTMLDivElement | null>;
}

export function DocumentPreview({ data, images, previewRef }: DocumentPreviewProps) {
  const montoNumero = formatearMonedaPeru(data.montoNumero);

  return (
    <section className="preview-wrap">
      <h2>Vista previa en tiempo real</h2>
      <div className="a4-page" ref={previewRef}>
        <header className="doc-header">
          <img src={images.headerLogo} alt="Logo ESSALUD" className="header-logo" />
          <p className="header-quote">{data.lemaAnual}</p>
        </header>

        <main className="doc-body">
          <h1>CONSTANCIA DE PRESTACIÓN-{data.numeroConstancia}-2026</h1>

          <p>
            El que suscribe, <strong>en calidad de Jefe de la Oficina de Adquisiciones</strong>, de la Red Asistencial La Libertad,
            Departamento de La Libertad;
          </p>

          <p className="bold">DEJA CONSTANCIA</p>

          <p>
            Que, {data.tratamiento} {data.nombresCompletos}, <strong>{data.identificado} CON DNI N° {data.dni}</strong>, CON RUC N° {data.ruc},
            ha cumplido con la prestación de servicio contratado por ESSALUD. Red Asistencial La Libertad,
            <strong> según el siguiente detalle:</strong>
          </p>

          <div className="detail-block">
            <p><strong>Objeto de Contratación</strong>: <strong>{data.objetivoContratacion}</strong></p>
            <p><strong>Orden de Compra N°</strong>: {data.ordenCompra}</p>
            <p><strong>Fecha de Orden de Compra</strong>: {data.fechaOrdenCompra}</p>
            <p><strong>Plazo de Ejecución</strong>: {data.plazoInicio} al {data.plazoFin}</p>
            <p><strong>Monto contratado</strong>: S/ {montoNumero} ({data.montoLetras})</p>
            <p><strong>Penalidad</strong>: {data.penalidad}</p>
          </div>

          <p>
            Finalmente, es necesario destacar que el solicitando prestó sus servicios demostrando un alto grado de responsabilidad,
            dedicación y compromiso con los servicios contratados, evidenciando un alto grado de profesionalismo en la aplicación de
            sus conocimientos y formación.
          </p>

          <p>Se expide la presente constancia a solicitud del interesado para los fines que crea conveniente.</p>

          <p className="doc-date">Trujillo, {data.fecha} de {data.mes} del {data.anio}.</p>
        </main>

        <footer className="doc-footer">
          <img src={images.footerLeft} alt="Pie izquierdo" className="footer-left" />
          <img src={images.footerRight} alt="Pie derecho" className="footer-right" />
        </footer>
      </div>
    </section>
  );
}
