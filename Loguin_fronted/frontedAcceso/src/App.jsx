import Login from "./componentes/Login";
import Register from "./componentes/Register";
import Home from "./componentes/Home";
import Prueba from "./componentes/Prueba";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthPro, useAuth } from "./context/AuthContext";
import { useNavigate } from "react-router-dom";


function App() {
  return (
    <div className="App">
      <AuthPro>
            <BrowserRouter>
          <Routes>
            <Route path="/register" element={<Register></Register>} />
            <Route path="/login" element={<Login></Login>} />
            <Route path="/" element={<Home />} />
            <Route path="/prueba" element={<Requireauth><Prueba></Prueba></Requireauth>}></Route>
          </Routes>
        </BrowserRouter>
      </AuthPro>
    </div>
)};

export default App;

//componente interno 
function Requireauth({children}){
  const {token} = useAuth();
  if(!token){
    Navigate("/login")
  }
  else{
    return children
  }
}

