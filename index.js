require('dotenv').config();
require('./config/db');

const express = require('express');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use('/api/auth', require('./routes/auth'));

app.get('/', (req, res) => {
    res.send(`Mi servidor esta funcionando :D
        Hola Mike, bienvenido a tu (mio, realmente) servidor de autenticacion remota
        Para usar la API, te dejo abajo los siguientes endpoints:
        POST /api/auth/register - Registrar un nuevo usuario
        POST /api/auth/login - Iniciar sesion y obtener un token JWT
        GET /api/protected - Acceder a una ruta protegida (requiere token JWT en el header Authorization)
        GET /api/me - Obtener informacion del usuario autenticado (requiere token JWT en el header Authorization)
        GET /api - Verificar que el servidor esta funcionando
    `);
});

const authMiddleware = require('./middleware/auth');
app.get('/api/protected', authMiddleware, (req, res) => {
    res.json({
        success: true,
        message: 'Acceso concedido al area 69',
        user: req.user, 
        data: {
            secureInfo: 'Esta es una informacion super secreta que solo los usuarios autenticados pueden ver.',
            timestamp: new Date().toISOString()
        }
    });
});

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Lamentamos los incovenientes, parece que la ruta que seleccionaste no existe, por favor, intenta nuevamente o contactanos al 614-324-1798.'
    });
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Ha ocurrido un error en el servidor. Por favor intenta nuevamente mas tarde. O contactanos a nuestro instagram: lord_sopita',
        error: process.env_NODE_ENV === 'development' ? err.message : undefined
    })
});

app.listen(process.env.PORT, () => {
    console.log('Hola Mike, bienvenido a tu (mio, realmente) servidor de autenticacion remota');
    console.log('Entorno:', process.env.NODE_ENV);
    console.log('API url: http://localhost:' + process.env.PORT + '/api');
    console.log(`Servidor corriendo en el puerto ${process.env.PORT}`);
    console.log('Para usar la API, te dejo abajo los siguientes endpoints:');
    console.log('POST /api/auth/register - Registrar un nuevo usuario');
    console.log('POST /api/auth/login - Iniciar sesion y obtener un token JWT');
    console.log('GET /api/protected - Acceder a una ruta protegida (requiere token JWT en el header Authorization)');
    console.log('GET /api/me - Obtener informacion del usuario autenticado (requiere token JWT en el header Authorization)');
    console.log('GET /api - Verificar que el servidor esta funcionando');
});

