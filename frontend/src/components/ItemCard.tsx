import { Link } from "react-router-dom";
import type { Location } from "../types";


interface BadgeProps {
  status: "OPEN" | "CLOSED";
}

export const StatusBadge = ({ status }: BadgeProps) => (
  <span className={status === "OPEN" ? "text-green-600" : "text-red-600"}>
    {status === "OPEN" ? "Abierta" : "Cerrada"}
  </span>
);

const ItemCard = ({ location }: { location: Location }) => (
  <Link to={`/locations/${location.id}`} className="block rounded border p-4 hover:bg-gray-50">
    <h2 className="font-bold">{location.name}</h2>
    <p>{location.building} · Piso {location.floor}</p>
    <StatusBadge status={location.status} />
  </Link>
);

export default ItemCard;
