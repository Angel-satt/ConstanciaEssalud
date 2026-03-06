import type { ConstanciaData } from "./types";

export const defaultData: ConstanciaData = {
  numeroConstancia: "033",
  tratamiento: "la Srta",
  nombresCompletos: "SANCHEZ ROMERO CLAUDIA ELIZABETH",
  identificado: "IDENTIFICADA",
  dni: "44326084",
  ruc: "10443260841",
  objetivoContratacion:
    "LICENCIADA EN ENFERMERIA CON PERFIL EN ATENCION PRIMARIA PARA EL HOSPITAL ALBRECHT DE LA RED ASISTENCIAL LA LIBERTAD",
  ordenCompra: "4504615456",
  fechaOrdenCompra: "23.01.2024",
  plazoInicio: "24.01.2024",
  plazoFin: "22.02.2024",
  montoNumero: "3400",
  montoLetras: "Tres mil cuatrocientos con 00/100 soles",
  penalidad: "SIN PENALIDAD",
  fecha: "17",
  mes: "Febrero",
  anio: "2026",
  lemaAnual: "\"Año Del Fortalecimiento De La Soberanía Nacinal\"",
};

export const emptyData: ConstanciaData = {
  ...defaultData,
  numeroConstancia: "",
  nombresCompletos: "",
  dni: "",
  ruc: "",
  objetivoContratacion: "",
  ordenCompra: "",
  fechaOrdenCompra: "",
  plazoInicio: "",
  plazoFin: "",
  montoNumero: "",
  montoLetras: "",
  penalidad: "",
  fecha: "",
  mes: "",
  anio: "",
};
