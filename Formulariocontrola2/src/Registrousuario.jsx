import { useState } from "react";
import Uma from "./assets/Uma.jpg";

function Registrousuario() {
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    password: "",
  });

  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrores((prev) => ({ ...prev, [name]: "" }));
  };

  const validar = () => {
    const nuevosErrores = {};
    if (!form.nombre.trim()) nuevosErrores.nombre = "El Nombre es obligatorio";
    if (!form.email.includes("@")) nuevosErrores.email = "El email debe contener @";
    if (form.password.length < 6) nuevosErrores.password = "Mínimo 6 caracteres";
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validar()) {
      console.log("Datos válidos:", form);
      setEnviado(true);
    }
  };

  if (enviado) {
    return (
      <div>
        <h2>¡Registro exitoso!</h2>
        <p>Nombre: {form.nombre}</p>
        <p>Email: {form.email}</p>
        <button onClick={() => setEnviado(false)}>Volver</button>
      </div>
    );
  }

  return (
  <div style={{
    minHeight: "100vh",
    backgroundImage: `url(${Uma})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  }}>

    <form onSubmit={handleSubmit} className="formulario">
      <h2>Registro de Usuarios</h2>

      <div>
        <label>Nombre</label>
        <input
          name="nombre"
          value={form.nombre}
          onChange={handleChange}
          placeholder="Tu nombre"
        />
        {errores.nombre && <p style={{ color: "red" }}>{errores.nombre}</p>}
      </div>

      <div>
        <label>Email</label>
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="correo@Umamusume.com"
        />
        {errores.email && <p style={{ color: "red" }}>{errores.email}</p>}
      </div>

      <div>
        <label>Contraseña</label>
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Mínimo 6 caracteres"
        />
        {errores.password && <p style={{ color: "red" }}>{errores.password}</p>}
      </div>

      <button type="submit">Registrar</button>
    </form>

  </div>
);
}

export default Registrousuario;