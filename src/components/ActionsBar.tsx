interface ActionsBarProps {
  onExportPdf: () => void;
  onExportDocx: () => void;
  disabled?: boolean;
}

export function ActionsBar({ onExportPdf, onExportDocx, disabled }: ActionsBarProps) {
  return (
    <section className="actions-panel">
      <h2>Acciones finales</h2>
      <div className="row-actions">
        <button type="button" onClick={onExportPdf} disabled={disabled}>Descargar PDF</button>
        <button type="button" onClick={onExportDocx} disabled={disabled}>Descargar Word (.docx)</button>
      </div>
    </section>
  );
}
