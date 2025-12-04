const express = require('express');
const router=express.Router();
const authController = require('../controllers/authController');
const AuthMiddleware = require('../middeware/authMiddeware');


router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/prueba', AuthMiddleware.verificarToken, authController.prueba);


module.exports = router;