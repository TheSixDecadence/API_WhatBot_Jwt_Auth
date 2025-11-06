const bcrypt = require('bcryptjs');

class User {
    // This constructor is used to initialize a new user object
    // It receives an object with the user's data
    // Then, this data can be used to create a new user or to return the user information without the password
    constructor(data) {
        this.id = data.id;
        this.name = data.name;
        this.email = data.email;
        this.password = data.password;
        this.createdAt = data.createdAt;
        this.updatedAt = data.updatedAt;
    }

    // Function to hash the password
    static async hashPassword(password) {
        // Generate a salt with 9 rounds
        const salt = await bcrypt.genSalt(9);

        // Store the hashed password
        const hashedPassword = await bcrypt.hash(password, salt);

        // Return the hashed password
        return hashedPassword;
    }

    // This method compares the plain password with the hashed one
    static async comparePassword(plainPassword, hashedPassword) {
        const isMatch = await bcrypt.compare(plainPassword, hashedPassword);
        
        return isMatch;
    }

    // Method to return the user information without the password
    toJSON() {
        return {
            id: this.id,
            name: this.name,
            phone: this.phone,
            createdAt: this.createdAt,
            updatedAt: this.updatedAt
        }
    }

    // This is a regex to validate the phone ensuring there's something before the @, and after that @ there's something followed by a dot and more text
    static isValidPhone(phone) {
        const phoneRegex = /^\d+@c\.us$/;
        return phoneRegex.test(phone);
    }

    // Validate the password based on the number of characters
    static isValidPassword(password) {
        return password && password.length >= 6;
        // Could have added more rules, but for now just requiring 6 characters seems sufficient
    }
}

module.exports = User;