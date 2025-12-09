import { useState } from "react";
import Navbar from "./Navbar";

function Register() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function guardar(e) {
    e.preventDefault();

    const respuesta = await fetch("http://localhost:4000/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, email, password }),
    });

    const data = await respuesta.json();
    console.log("Registro:", data);
  }

  return (
    <form onSubmit={guardar}>
      <Navbar />
      <h2>Register</h2>

      <input
        type="text"
        placeholder="Nombre"
        onChange={(event) => setNombre(event.target.value)}
        required
      />

      <input
        type="email"
        placeholder="Email"
        onChange={(event) => setEmail(event.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(event) => setPassword(event.target.value)}
        required
      />

      <button type="submit">Registrarse</button>
    </form>
  );
}

export default Register;
