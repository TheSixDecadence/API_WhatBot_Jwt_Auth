const jwt = require('jsonwebtoken');

module.exports = function(req, res, next) {
    const authHeader = req.header('authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            success: false,
            message: 'No se proporciono un token de autenticacion valido.'
        });
    }
    
    const token = authHeader.replace('Bearer ', '');

    if (!token) {
        return res.status(401).json({
            success: false,
            message: '¿A donde crees que vas sin tu pase de acceso (Token)?'
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded.user;

        next();
    } catch {
        if (err.name === 'TokenExpiredError') {
            return res.status(401).json({
                success: false,
                message: 'Eso se vencio hace días, parce.'
            });
        }

        res.status(401).json({
            success: false,
            message: 'Token de autenticacion invalido.'
        });
    }
} 