const express = require("express");
const path = require("path");
const coreRoutes = require("./src/routes");
const authRoutes = require("./src/routes/auth.routes");
const multer = require("multer");
const userRoutes = require("./src/routes/user.routes")
const fileRoutes = require("./src/routes/file.routes")
// const ejs = require("ejs");

const upload = multer({
  dest: "uploads/",
});

const app = express();
const PORT = 3000;
// const session = require("express-session");

//serve static file
// app.use(express.static(path.join(__dirname, "static")));

//middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// app.use(
//   session({
//     secret: "mysecret123",
//     resave: false,
//     saveUninitialized: true,
//   })
// );
app.use("/", coreRoutes);
app.use("/", authRoutes);
app.use("/users", userRoutes);
app.use("/files", fileRoutes)

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
})

app.listen(3000, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
