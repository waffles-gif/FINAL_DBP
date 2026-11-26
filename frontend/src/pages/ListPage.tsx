import { useEffect, useState } from "react";
import ItemCard, { StatusBadge } from "../components/ItemCard";
import Pagination, { QueryState } from "../components/Pagination";
import axios from "axios";
import { closeTicket, getErrorMsg, getLocations, getMyTickets } from "../api/services";
import type { Location, Page, Ticket } from "../types";

const ListPage = () => {
  const [data, setData] = useState<Page<Location>>();
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const cargar = async () => {
    setLoading(true);
    setError("");
    try {
      setData(await getLocations(page));
    } catch (err) {
      setError(getErrorMsg(err));
    }
    setLoading(false);
  };

  useEffect(() => { cargar(); }, [page]);

  return (
    <div className="p-6">
      <h1 className="mb-4 text-2xl font-bold">Aulas</h1>

      <QueryState loading={loading} error={error} empty={!data?.items.length}
        emptyMsg="No hay aulas." onRetry={cargar}>
        <div className="grid gap-4 sm:grid-cols-2">
          {data?.items.map((l) => <ItemCard key={l.id} location={l} />)}
        </div>
        <Pagination page={page} totalPages={data?.totalPages ?? 1} onChange={setPage} />
      </QueryState>
    </div>
  );
};

export default ListPage;

//mis solisictudes
export const MyTicketsPage = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");

  const cargar = async () => {
    setLoading(true);
    setError("");
    try {
      setTickets(await getMyTickets());
    } catch (err) {
      setError(getErrorMsg(err));
    }
    setLoading(false);
  };

  useEffect(() => { cargar(); }, []);

  const cerrar = async (id: number) => {
    if (!confirm("¿Seguro que quieres cerrar esta solicitud?")) return;
    setAviso("");
    try {
      await closeTicket(id);
      setAviso("Solicitud cerrada");
    } catch (err) {
      const cambiada = axios.isAxiosError(err) && err.response?.data.code === "INVALID_STATE";
      setAviso(cambiada ? "Esta solicitud ya había cambiado, se ha actualizado la lista" : getErrorMsg(err));
    }
    cargar();
  };

  return (
    <div className="p-6">
      <h1 className="mb-4 text-2xl font-bold">Mis solicitudes</h1>
      {aviso && <p className="mb-4 text-blue-600">{aviso}</p>}

      <QueryState loading={loading} error={error} empty={tickets.length === 0}
        emptyMsg="No tienes solicitudes." onRetry={cargar}>
        <table className="w-full text-left">
          <thead>
            <tr className="border-b"><th>ID</th><th>Aula</th><th>Descripción</th><th>Estado</th><th></th></tr>
          </thead>
          <tbody>
            {tickets.map((t) => (
              <tr key={t.id} className="border-b">
                <td>{t.id}</td><td>{t.resourceName}</td><td>{t.description}</td>
                <td><StatusBadge status={t.status} /></td>
                {/* solo se puede cerrar si esta abierta */}
                <td>{t.status === "OPEN" && <button onClick={() => cerrar(t.id)} className="text-red-600">Cerrar</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </QueryState>
    </div>
  );
};
