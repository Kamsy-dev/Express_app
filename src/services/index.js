const express = require("express");
const router = express.Router();

router.get('/', (req, res) => {
    res.send({ message: "welcome to our api"});
})

router,get('/about', (req, res) => {
    res.send({ message: "welcome to our about endpoint"});
});

module.exports = router;