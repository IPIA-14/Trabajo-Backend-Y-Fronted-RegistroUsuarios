import Login from "./componentes/Login";
import Register from "./componentes/Register";
import Home from "./componentes/Home";
import Prueba from "./componentes/Prueba";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Home />} />
          <Route path="/prueba" element={<Prueba />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

