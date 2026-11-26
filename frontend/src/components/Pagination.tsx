import type { ReactNode } from "react";

interface Props {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

const Pagination = ({ page, totalPages, onChange }: Props) => (
  <div className="mt-6 flex items-center justify-center gap-4">
    <button disabled={page <= 1} onClick={() => onChange(page - 1)}
      className="rounded border px-3 py-1 disabled:opacity-40">Anterior</button>
    <span>Página {page} de {totalPages}</span>
    <button disabled={page >= totalPages} onClick={() => onChange(page + 1)}
      className="rounded border px-3 py-1 disabled:opacity-40">Siguiente</button>
  </div>
);

export default Pagination;


interface QueryStateProps {
  loading: boolean;
  error: string;
  empty: boolean;
  emptyMsg: string;
  onRetry: () => void;
  children: ReactNode;
}

export const QueryState = ({ loading, error, empty, emptyMsg, onRetry, children }: QueryStateProps) => {
  if (loading) return <p>Cargando...</p>;
  if (error) return (
    <div>
      <p className="text-red-600">{error}</p>
      <button onClick={onRetry} className="mt-2 rounded border px-3 py-1">Reintentar</button>
    </div>
  );
  if (empty) return <p>{emptyMsg}</p>;
  return <>{children}</>;
};
