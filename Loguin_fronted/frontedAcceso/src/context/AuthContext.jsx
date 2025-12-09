
//const es para que las variables vallan de compononte en componenete que son los cuales que necesita
import { createContext, useContext } from "react";
import { useState } from "react";
// children va a set todo lo que esta dentro de AuthContext
const AuthContext = createContext();

export const AuthPro=({children})=>{
        const [token,setToken]=useState("")
        const [usuarioName,setUsuarioName]=useState("")
    const GuardarToken=(tk/*recibir token login*/)=>{
        setToken(tk)
    }
    const GuardarUsuarioName=(name)=>{
        setUsuarioName(name)
    }
    return(
        <AuthContext.Provider value={{token,GuardarToken,usuarioName,GuardarUsuarioName}}>
            {children}
        </AuthContext.Provider>
    )
}
    
//hook para usar el contexto
export const useAuth=()=>{
    return useContext(AuthContext)
}



