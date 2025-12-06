const express = require("express");
const UserService = require("../services/user.service");

const router = express.Router();
const userService = new UserService();

const isAuthenticated = (req, res, next) => {
    const isAuth = req.query?.isAuth;
    if (isAuth) {
        console.log("user is Authenticated");
        return next();
    }

    return res.send({message: "Unauthorised"})
}

router.get('/', isAuthenticated, (req, res) => {
    const users = userService.getUsers();
    return res.send(users);
})

router.get("/:username", (req, res) => {
    const {username} = req.params;
    const user = { username };
    return res.send(user);
});

module.exports = router;