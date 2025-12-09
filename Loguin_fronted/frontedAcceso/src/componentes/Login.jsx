import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; 
import Navbar from "./Navbar";


function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const {GuardarToken}=useAuth()
  const {GuardarUsuarioName}=useAuth()

  async function guardar(e) {
    e.preventDefault();

    const respuesta = await fetch("http://localhost:4000/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await respuesta.json();
    console.log("Login:", data);

    GuardarToken(data.token)
    GuardarUsuarioName(data.usuario.nombre)

    navigate("/prueba");
  }

  return (
    <form onSubmit={guardar}>
      <Navbar />
      <h2>Login</h2>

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

      <button type="submit">Login</button>
    </form>
  );
}

export default Login;
