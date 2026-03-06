export type GenderKey = string;
export type IdentificadoKey = "IDENTIFICADA" | "IDENTIFICADO";

export interface ConstanciaData {
  numeroConstancia: string;
  tratamiento: GenderKey;
  nombresCompletos: string;
  identificado: IdentificadoKey;
  dni: string;
  ruc: string;
  objetivoContratacion: string;
  ordenCompra: string;
  fechaOrdenCompra: string;
  plazoInicio: string;
  plazoFin: string;
  montoNumero: string;
  montoLetras: string;
  penalidad: string;
  fecha: string;
  mes: string;
  anio: string;
  lemaAnual: string;
}

export interface ImageOverrides {
  headerLogo?: File;
  footerLeft?: File;
  footerRight?: File;
}

export interface PreviewImageSources {
  headerLogo: string;
  footerLeft: string;
  footerRight: string;
}
