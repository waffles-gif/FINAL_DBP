import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="flex justify-between bg-blue-600 px-6 py-3 text-white">
      <Link to="/dashboard" className="font-bold">AulaSoporte</Link>
      {isLoggedIn ? (
        <div className="flex gap-4">
          <Link to="/my-tickets">Mis solicitudes</Link>
          <button onClick={() => { logout(); navigate("/login"); }}>Cerrar sesión</button>
        </div>
      ) : (
        <div className="flex gap-4">
          <Link to="/login">Login</Link>
          <Link to="/register">Registro</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
