const bcrypt = require('bcrypt'); //se usa para encriptar la contraseña 
const {PrismaClient} = require('@prisma/client');
const prisma = new PrismaClient();
const jwt = require('jsonwebtoken'); //se usa para encriptar la contraseña
const SECRET="claveSecreta"; //clave secreta


const authService = {
    async register(data){

        /*nombre = data.nombre;
        email = data.email;
        password = data.password;*/ //se llama destructurCION lo que abahjo es solo una linea de codigo

        const {nombre, email, password} = data;
        //encriptar el password
        const datoencriptado = await bcrypt.hash(password,10)
        const usuario = await prisma.usuario.create({
            data: {
                nombre, 
                email, 
                password: datoencriptado}
        })
        return usuario;

    },
    //para logearnos con el email y el loguin
    async login(data){
        const {email, password} = data; //para traerlos de la base de datos y buscar el usuario que tiene el correo
        const usuario = await prisma.usuario.findFirst({//aqui busca el usuario
            where:{email} //buscamos el correo del usuario
        }) 
        const desencriptado = await bcrypt.compare(password, usuario.password) //comparamos la contraseña con la encriptada
        if(!desencriptado){
            return {msj:"Credenciales incorrectas"}  //si no son iguales devuelve el mensaje de error
        }
        else{
            const token = jwt.sign({
                id:usuario.id,
                email:usuario.email,
            },
            SECRET,
            {
               expiresIn: '1d', //tiempo de expiracion
            })
            return {usuario, token} //devuelve el usuario y el token
        }
    }
    
}

module.exports = authService;