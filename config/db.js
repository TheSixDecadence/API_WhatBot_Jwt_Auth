//Nunca habia usado esto, entonces no se si esta bien :P, pero es la simulación de la base de

console.log('La simulación inicializa con mae');

global.users = [];

const db = {
    users: {
        findByEmail: (email) => {
            return global.users.find(user => user.email === email);
        },
        findById: (id) => {
            return global.users.find(user => user.id === id);
        },
        create: (user) => {
            const newUser = {
                id: global.users.length + 1,
                ...user,
                createdAt: new Date(),
                updatedAt: new Date()
            };
            global.users.push(newUser);
            return newUser;
        },
        getAll: () => {
            return global.users;
        },
        findByPhone: (phone) => {
            return global.users.find(user => user.phone === phone);
        }
    }
}

module.exports = db;