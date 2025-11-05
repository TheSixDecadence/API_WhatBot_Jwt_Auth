const bcrypt = require('bcryptjs');

class User {
    constructor(data) {
        this.id = data.id;
        this.name = data.name;
        this.email = data.email;
        this.password = data.password;
        this.createdAt = data.createdAt;
        this.updatedAt = data.updatedAt;
    }

    static async hashPassword(password) {
        const salt = await bcrypt.genSalt(9);

        const hashedPassword = await bcrypt.hash(password, salt);

        return hashedPassword;
    }

    static async comparePassword(plainPassword, hashedPassword) {
        const isMatch = await bcrypt.compare(plainPassword, hashedPassword);
        
        return isMatch;
    }

    toJSON() {
        return {
            id: this.id,
            name: this.name,
            email: this.email,
            createdAt: this.createdAt,
            updatedAt: this.updatedAt
        }
    }

    static isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    static isValidPassword(password) {
        return password && password.length >= 6;
        //Podría haber puesto más reglas, pero por ahora solo con que tenga 6 caracteres me parece suficiente
    }
}

module.exports = User;