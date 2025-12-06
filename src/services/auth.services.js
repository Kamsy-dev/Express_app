const UserService = require("./user.service");

const userService = new UserService();

function registerUser({ name, email, password }) {
    if (!name || !email || !password) {
        return { success: false, message: "missing fields" };
    }

    return userService.create({ email, name, password});
}

module.exports = { registerUser };