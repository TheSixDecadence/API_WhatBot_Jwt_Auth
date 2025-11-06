const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const db = require('../config/db');
const { validateRegister, validateLogin } = require('../middleware/validation');
const authMiddleware = require('../middleware/auth');

router.post('/register', validateRegister, async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await db.users.findByEmail(email);

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'Ya existe una cuenta registrada con ese correo electronico.'
            });
        }

        const hashedPassword = await User.hashPassword(password);

        const newUser = await db.users.create({
            name,
            email,
            password: hashedPassword
        });

        const payload = {
            user: {
                id: newUser.id,
                email: newUser.email,
                name: newUser.name
            }
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE});

        res.status(201).json({
            success: true,
            message: 'Usuario registrado exitosamente.',
            token: token,
            user: new User(newUser).toJSON()
        });
    } catch (error) {
        console.error('Error en /register:', error);

        res.status(500).json({
            success: false,
            message: 'Error (Muy probablemente) del servidor, contacta a Maik para ver que onda'
        });
    }
    
    router.post('/login', validateLogin, async (req, res) => {
        try {
            const { email, password } = req.body;
            const userData = await db.users.findByEmail(email);

            if (!userData) {
                return res.status(400).json({
                    success: false,
                    message: 'Credenciales invalidas.'
                });
            }

            const user = new User(userData);
            const isMatch = await User.comparePassword(password, user.password);

            if (!isMatch) {
                return res.status(400).json({
                    success: false,
                    message: 'Credenciales invalidas.'
                });
            }

            const payload = {
                user: {
                    id: user.id,
                    email: user.email,
                    name: user.name
                }
            };

            const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE});
            res.json({
                success: true,
                message: 'Inicio de sesion exitoso.',
                token: token,
                user: user.toJSON()
            });
        } catch (error) {
            console.error('Error en /login:', error);

            res.status(500).json({
                success: false,
                message: 'Error (Muy probablemente) del servidor, contacta a Maik para ver que onda'
            });
        }
    });

    router.get('/me', authMiddleware, async (req, res) => {
        try {
            const userData = await db.users.findById(req.user.id);

            if (!userData) {
                return res.status(404).json({
                    success: false,
                    message: 'Usuario no encontrado.'
                });
            }

            const user = new User(userData);

            res.json({
                success: true,
                user: user.toJSON()
            });
        } catch (error) {
            console.error('Error en /me:', error);

            res.status(500).json({
                success: false,
                message: 'Error (Muy probablemente) del servidor, contacta a Maik para ver que onda'
            });
        }
    });

    router.get('/', (req, res) => {
        res.send('Ruta de autenticacion funcionando :D');
    });
});

router.post('/wpp-login', async (req, res) => {
        try {
            const { phone, password } = req.body;

            if (!phone) {
                return res.status(400).json({
                    success: false,
                    message: 'El numero de telefono es obligatorio.'
                })
            }

            const user = await db.users.findByPhone(phone);

            if (!user) {
                return res.status(400).json({
                    success: false,
                    message: 'Credenciales invalidas.'
                });
            }

            const isPasswordValid = await User.comparePassword(password, user.password);

            if (!isPasswordValid) {
                return res.status(400).json({
                    success: false,
                    message: 'Credenciales invalidas.'
                });
            }

            const payload = {
                user: {
                    id: user.id,
                    phone: user.phone,
                    name: user.name
                }
            }

            const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });

            res.json({
                success: true,
                message: 'Inicio de sesion exitoso.',
                token: token,
                user: new User(user).toJSON()
            });
        } catch (error) {
            console.error('Error en /wpp-login:', error);

            res.status(500).json({
                success: false,
                message: 'Error (Muy probablemente) del servidor, contacta a Maik para ver que onda'
            });
        }
    })

    router.post('/wpp-register', async (req, res) => {
        try {
            const { phone, password } = req.body;

            if (!phone || !password) {
                return res.status(400).json({
                    success: false,
                    message: 'Telefono y contrasena son obligatorios.'
                });
            }

            const existingUser = await db.users.findByPhone(phone);

            if (existingUser) {
                return res.status(400).json({
                    success: false,
                    message: 'Ya existe una cuenta registrada con ese numero de telefono.'
                });
            }

            const hashedPassword = await User.hashPassword(password);

            const newUser = await db.users.create({
                phone,
                password: hashedPassword
            });

            const payload = {
                user: {
                    id: newUser.id,
                    phone: newUser.phone,
                    name: newUser.name
                }
            }

            const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE});

            res.status(201).json({
                success: true,
                message: 'Usuario registrado exitosamente.',
                token: token,
                user: new User(newUser).toJSON()
            });
        } catch (error) {
            console.error('Error en /wpp-register:', error);

            res.status(500).json({
                success: false,
                message: 'Error (Muy probablemente) del servidor, contacta a Maik para ver que onda'
            });
        }
    });

module.exports = router;