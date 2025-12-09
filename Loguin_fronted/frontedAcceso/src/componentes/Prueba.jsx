import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import Navbar from "./Navbar";

function Prueba() {
    const { token, usuarioName } = useAuth();

    useEffect(() => {
        if (token) {
            traer();
        }
    }, [token]);

    async function traer() {
        const respuesta = await fetch("http://localhost:4000/api/prueba", {
            method: "GET",
            headers: {
                authorization: `Bearer ${token}`
            }
        });
        const res = await respuesta.json();
        console.log(res);
    }

    return (
        
        <div>
        <Navbar></Navbar>
            <h1>Prueba</h1>
            <p>Hola { usuarioName}</p>
        </div>
        
        
    );
}

export default Prueba;
