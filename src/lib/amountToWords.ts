const UNIDADES = [
  "",
  "uno",
  "dos",
  "tres",
  "cuatro",
  "cinco",
  "seis",
  "siete",
  "ocho",
  "nueve",
];

const DECENAS_ESPECIALES = [
  "diez",
  "once",
  "doce",
  "trece",
  "catorce",
  "quince",
  "dieciseis",
  "diecisiete",
  "dieciocho",
  "diecinueve",
];

const DECENAS = [
  "",
  "",
  "veinte",
  "treinta",
  "cuarenta",
  "cincuenta",
  "sesenta",
  "setenta",
  "ochenta",
  "noventa",
];

const CENTENAS = [
  "",
  "ciento",
  "doscientos",
  "trescientos",
  "cuatrocientos",
  "quinientos",
  "seiscientos",
  "setecientos",
  "ochocientos",
  "novecientos",
];

function convertirDecenas(numero: number): string {
  if (numero < 10) return UNIDADES[numero];
  if (numero < 20) return DECENAS_ESPECIALES[numero - 10];
  if (numero < 30) {
    if (numero === 20) return "veinte";
    return `veinti${UNIDADES[numero - 20]}`;
  }
  const decena = Math.floor(numero / 10);
  const unidad = numero % 10;
  if (unidad === 0) return DECENAS[decena];
  return `${DECENAS[decena]} y ${UNIDADES[unidad]}`;
}

function convertirCentenas(numero: number): string {
  if (numero === 0) return "";
  if (numero === 100) return "cien";
  const centena = Math.floor(numero / 100);
  const resto = numero % 100;
  if (centena === 0) return convertirDecenas(resto);
  if (resto === 0) return CENTENAS[centena];
  return `${CENTENAS[centena]} ${convertirDecenas(resto)}`;
}

function convertirMiles(numero: number): string {
  if (numero < 1000) return convertirCentenas(numero);
  const miles = Math.floor(numero / 1000);
  const resto = numero % 1000;
  const milesTexto = miles === 1 ? "mil" : `${convertirCentenas(miles)} mil`;
  if (resto === 0) return milesTexto;
  return `${milesTexto} ${convertirCentenas(resto)}`;
}

function convertirMillones(numero: number): string {
  if (numero < 1_000_000) return convertirMiles(numero);
  const millones = Math.floor(numero / 1_000_000);
  const resto = numero % 1_000_000;
  const millonesTexto =
    millones === 1 ? "un millon" : `${convertirMiles(millones)} millones`;
  if (resto === 0) return millonesTexto;
  return `${millonesTexto} ${convertirMiles(resto)}`;
}

function capitalizar(texto: string): string {
  if (!texto) return texto;
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

export function montoNumeroALetras(input: string): string {
  const limpio = input.replace(/\s/g, "").replace(",", ".");
  if (!limpio) return "";
  const valor = Number(limpio);
  if (Number.isNaN(valor) || valor < 0 || valor > 999_999_999.99) return "";

  const entero = Math.floor(valor);
  const centimos = Math.round((valor - entero) * 100);

  const enteroTexto = entero === 0 ? "cero" : convertirMillones(entero);
  const centimosTexto = String(centimos).padStart(2, "0");
  return `${capitalizar(enteroTexto)} con ${centimosTexto}/100 soles`;
}

export function formatearMonedaPeru(input: string): string {
  const limpio = input.replace(/\s/g, "").replace(",", ".");
  if (!limpio) return "";
  const valor = Number(limpio);
  if (Number.isNaN(valor)) return "";

  const tieneDecimales = limpio.includes(".");
  return new Intl.NumberFormat("es-PE", {
    minimumFractionDigits: tieneDecimales ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(valor);
}
