class UserService {

    getUsers() {
        return [];
    }

    create({ email, name, password }) {
        return { email, name, password };
    }
}

module.exports = UserService;