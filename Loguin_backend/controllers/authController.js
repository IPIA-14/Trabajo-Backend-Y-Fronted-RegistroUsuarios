const authService = require('../services/authServece'); //llamanos al servece y el metodo
const authController = {
    async register(req, res){
        const usuario = await authService.register(req.body);
        res.json({mensaje: "Usuario creado con exito", usuario}); // metodo 1
    },
    /*async login(req, res){
        const {email, password} = req.body;
        const usuario = await authService.login({email, password}); // metodo 2
        res.status(200).json(usuario);
    },
    async logout(req, res){
        const {email, password} = req.body;
        const usuario = await authService.logout({email, password});
        res.status(200).json(usuario);
    },*/
    async login(req,res){
        const usuarioLogueado = await authService.login(req.body)
        res.json(usuarioLogueado)
    },
    async prueba(req,res){
        return res.json("este es el metodo de prue")
    }
}
module.exports = authController;