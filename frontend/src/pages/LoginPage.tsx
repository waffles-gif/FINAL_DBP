import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import FormField from "../components/FormField";
import { getErrorMsg, loginUser } from "../api/services";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const registrado = useLocation().state?.registrado; // vengo del registro
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const { token } = await loginUser(email, password);
      login(token); // se guarda en localStorage
      navigate("/dashboard");
    } catch (err) {
      setError(getErrorMsg(err));
    }
  };

  return (
    <div className="mx-auto mt-16 max-w-sm rounded border p-6">
      <h1 className="mb-4 text-2xl font-bold">Iniciar sesión</h1>
      {registrado && !error && <p className="mb-4 text-green-600">Cuenta creada, ya puedes entrar</p>}
      {error && <p className="mb-4 text-red-600">{error}</p>}

      <form onSubmit={handleSubmit}>
        <FormField label="Correo" value={email} onChange={setEmail} />
        <FormField label="Contraseña" type="password" value={password} onChange={setPassword} />
        <button className="w-full rounded bg-blue-600 py-2 text-white">Entrar</button>
      </form>

      <p className="mt-4 text-sm">¿No tienes cuenta? <Link to="/register" className="text-blue-600">Regístrate</Link></p>
    </div>
  );
};

export default LoginPage;
