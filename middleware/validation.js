const User = require('../models/User');

const validateRegister = (req, res, next) => {

    if(!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({
            success: false,
            message: 'No se proporcionaron datos en el cuerpo de la solicitud.'
        });
    }

    const { name, email, password } = req.body;
    const errors = [];

    if (!name || name.trim() === '') {
        errors.push('El nombre es obligatorio.');
    }

    if (!email || !User.isValidEmail(email)) {
        errors.push('El correo electronico no es valido.');
    }

    if (!password || !User.isValidPassword(password)) {
        errors.push('La contrasena debe tener al menos 6 caracteres.');
    }

    if (name && name.length > 40) {
        errors.push('El nombre no puede exceder los 40 caracteres.');
    }

    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            message: 'Error de validacion en los datos proporcionados.',
            errors: errors
        });
    }

    next();
};

const validateLogin = (req, res, next) => {
    const { email, password } = req.body;
    const errors = [];

    if (!email || !User.isValidEmail(email)) {
        errors.push('El correo electronico no es valido.');
    }

    if (!password) {
        errors.push('La contrasena es obligatoria.');
    }

    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            message: 'Error de validacion en los datos proporcionados.',
            errors: errors
        });
    }

    next();
};

module.exports = {
    validateRegister,
    validateLogin
};