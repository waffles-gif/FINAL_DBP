import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import FormField from "../components/FormField";
import { getErrorMsg, registerUser } from "../api/services";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ name: "", email: "", password: "" });
  const [apiError, setApiError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setApiError("");

    const nuevos = {
      name: !name.trim() || name.length > 100 ? "Obligatorio, máximo 100 caracteres" : "",
      email: !/^\S+@\S+\.\S+$/.test(email) ? "Correo no válido" : "",
      password: password.length < 8 || password.length > 72 ? "Entre 8 y 72 caracteres" : "",
    };
    setErrors(nuevos);
    if (nuevos.name || nuevos.email || nuevos.password) return;

    try {
      await registerUser(name.trim(), email, password);
      navigate("/login", { state: { registrado: true } });
    } catch (err) {
      setApiError(getErrorMsg(err));
    }
  };

  return (
    <div className="mx-auto mt-16 max-w-sm rounded border p-6">
      <h1 className="mb-4 text-2xl font-bold">Crear cuenta</h1>
      {apiError && <p className="mb-4 text-red-600">{apiError}</p>}

      <form onSubmit={handleSubmit}>
        <FormField label="Nombre" value={name} onChange={setName} error={errors.name} />
        <FormField label="Correo" value={email} onChange={setEmail} error={errors.email} />
        <FormField label="Contraseña" type="password" value={password} onChange={setPassword} error={errors.password} />
        <button className="w-full rounded bg-blue-600 py-2 text-white">Registrarse</button>
      </form>

      <p className="mt-4 text-sm">¿Ya tienes cuenta? <Link to="/login" className="text-blue-600">Inicia sesión</Link></p>
    </div>
  );
};

export default RegisterPage;
