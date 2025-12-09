const express = require('express');
const app = express();
const authRoute = require('./routes/authRoute');//rutas
const cors = require('cors');

app.use(cors({
    origin: "http://localhost:5173",
    methodos: ["GET", "POST", "PUT", "DELETE"],
    allowHeaders: ["Content-Type"],
    }   
))
app.use(express.json()); // PARA CONECTAR CON EL FORMATO
app.use('/api', authRoute);

app.listen(4000, () => {
    console.log('servidor corriendo en puerto 4000');
});
