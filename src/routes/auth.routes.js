const express = require("express");
const { registerUser } = require("../services/auth.services")

const router = express.Router();

class User {
  users = new Map(); 

  add(name, email, password) {
      return this.users.set(email, {name, email, password})
  }

  remove(email) {
     return this.users.delete(email);
  }

  get(email) {
    return this.users.get(email)
  }

  update(email) {

  }
}

router.post("/signup", (req, res) => {
  const { name, email, password } = req.body;

  const result = registerUser({name, email, password});

  return res.send(result);
});

module.exports = router;
