
import { useEffect, useState, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import FormField from "../components/FormField";
import { StatusBadge } from "../components/ItemCard";
import { createTicket, getErrorMsg, getLocation } from "../api/services";
import type { Location } from "../types";

const DetailPage = () => {
  const { id } = useParams() as { id: string };
  const [location, setLocation] = useState<Location | null>(null);
  const [error, setError] = useState("");

  // formulario
  const [descripcion, setDescripcion] = useState("");
  const [errorCampo, setErrorCampo] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [ok, setOk] = useState("");

  const cargar = async () => {
    try {
      setLocation(await getLocation(id));
    } catch (err) {
      setError(getErrorMsg(err));
    }
  };

  useEffect(() => { cargar(); }, [id]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setOk("");

    const texto = descripcion.trim();
    if (texto.length < 10 || texto.length > 200) {
      setErrorCampo("la descripción tiene que tener entre 10 y 200 caracteres");
      return;
    }
    setErrorCampo("");

    setEnviando(true);
    try {
      await createTicket(id, texto);
      setOk("Ssolicitud enviada correctamente");
      setDescripcion("");
      await cargar();
    } catch (err) {
      setErrorCampo(getErrorMsg(err));
      // 409 LOCATION_CLOSED -> el aula se cerro, aviso y vuelvo a pedir el detalle
      if (axios.isAxiosError(err) && err.response?.data.code === "LOCATION_CLOSED") {
        setErrorCampo("El espacio está cerrado y no admite solicitudes");
        await cargar();
      }
    }
    setEnviando(false);
  };

  if (error) return <p className="p-6 text-red-600">{error}</p>;
  if (!location) return <p className="p-6">Cargando...</p>;

  const cerrada = location.status === "CLOSED";

  return (
    <div className="mx-auto max-w-xl p-6">
      <Link to="/dashboard" className="text-blue-600">← Volver al dashboard</Link>

      <h1 className="mt-4 text-2xl font-bold">{location.name}</h1>
      <p className="my-2">{location.description}</p>
      <p>{location.building} · Piso {location.floor}</p>
      <p>Estado: <StatusBadge status={location.status} /></p>

      <form onSubmit={handleSubmit} className="mt-6">
        <FormField label="Describe el problema" textarea value={descripcion}
          onChange={setDescripcion} error={errorCampo} />
        {ok && <p className="text-sm text-green-600">{ok}</p>}

        <button disabled={enviando || cerrada}
          className="mt-2 rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-40">
          {enviando ? "Enviando" : "Enviar Solicitud"}
        </button>
        {cerrada && <p className="text-sm text-gray-500">Esta aula está cerrada, no acepta solicitudes.</p>}
      </form>
    </div>
  );
};

export default DetailPage;
