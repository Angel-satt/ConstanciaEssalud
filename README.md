# Generador de Constancias ESSALUD

Aplicacion web para generar constancias con:
- formulario editable,
- vista previa tipo hoja A4 en tiempo real,
- exportacion a PDF,
- exportacion a Word (`.docx`) usando la plantilla real `CONSTANCIA ejemplo.docx`.

## Requisitos

- Node.js 20+
- npm 10+

## Ejecutar localmente

```bash
npm install
npm run dev
```

Abre la URL que muestra Vite (normalmente `http://localhost:5173`).

## Build de produccion

```bash
npm run build
npm run preview
```

## Estructura principal

- `public/templates/CONSTANCIA_ejemplo.docx`: plantilla Word base (fuente de verdad visual).
- `public/assets/template/*.png`: imagenes extraidas de encabezado/pie del Word.
- `src/components/FormPanel.tsx`: formulario de datos e imagenes.
- `src/components/DocumentPreview.tsx`: render visual A4 en tiempo real.
- `src/lib/amountToWords.ts`: conversion monto numero -> letras (soles, con decimales).
- `src/lib/docxTemplate.ts`: reemplazo de MERGEFIELD e imagenes para exportar `.docx` real.
- `src/lib/pdfExport.ts`: exportacion PDF desde vista previa.

## Notas

- El campo `Monto contratado en LETRAS` se sincroniza automaticamente desde `Monto contratado en N°`.
- Si cargas imagenes nuevas, se usan en la vista previa y en el Word exportado.
- El texto de ano del encabezado se puede editar desde el formulario.
