"use client";

const LABELS = {
  "Apellidos y Nombre.": "Apellidos y Nombre",
  "Nivel Académico.": "Nivel Académico",
  "Código de Unidad.": "Código de Unidad",
  "Unidad de Adscripción.": "Unidad de Adscripción",
  "Estado.": "Estado",
  "Fecha de Ingreso a la Institución.": "Fecha de Ingreso",
  "Tiempo de Servicio en la Institución.": "Tiempo de Servicio (años)",
  "Género.": "Género",
  "Conceptos Presupuestarios. (Tipo de Empleado).": "Tipo de Empleado",
  "Cargo.": "Cargo",
  "Cédula de Identidad": "Cédula de Identidad",
  Desc: "Desc",
  Total: "Total",
};

function formatValue(value) {
  if (value == null || value === "") return "—";
  if (typeof value === "number" && !Number.isInteger(value)) return value.toFixed(2);
  return String(value);
}

export default function FinancialResults({ result }) {
  if (result == null) {
    return (
      <div className="mt-8 rounded border border-secondary/20 p-4 bg-background text-foreground">
        <h2 className="text-lg font-semibold mb-2 text-secondary">Resultados</h2>
        <p className="text-sm text-foreground/70">Ingrese una cédula y pulse Buscar para consultar.</p>
      </div>
    );
  }

  if (result.error) {
    return (
      <div className="mt-8 rounded border border-secondary/20 p-4 bg-background text-foreground">
        <h2 className="text-lg font-semibold mb-2 text-secondary">Resultados</h2>
        <p className="text-sm text-primary">{result.error}</p>
      </div>
    );
  }

  if (!result.found || !result.data) {
    return (
      <div className="mt-8 rounded border border-secondary/20 p-4 bg-background text-foreground">
        <h2 className="text-lg font-semibold mb-2 text-secondary">Resultados</h2>
        <p className="text-sm text-foreground/70">No se encontró información para la cédula ingresada.</p>
      </div>
    );
  }

  const record = result.data;

  return (
    <div className="mt-8 rounded border border-secondary/20 p-4 bg-background text-foreground">
      <h2 className="text-lg font-semibold mb-4 text-secondary">Resultados</h2>
      <dl className="grid gap-2 sm:grid-cols-2">
        {Object.entries(record).map(([key, value]) => (
          <div key={key} className="flex flex-col gap-0.5">
            <dt className="text-xs font-medium text-foreground/70 uppercase tracking-wide">
              {LABELS[key] ?? key}
            </dt>
            <dd className="text-foreground">{formatValue(value)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
