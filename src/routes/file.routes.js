const express = require("express");
const router = express.Router();
const multer = require("multer");
const fs = require("fs");
const path = require("path");


const upload = multer({
  dest: "uploads/",
});

router.get('/upload', (req, res, next) => {
    const files = [];
    res.sendFile(path.join(__dirname, "../../", "../templates/upload.html"))
})

router.get("/", upload.single("profile-picture"), (req, res, next) => {
    const file = req.file;
    return res.json({
        message: "Uploaded",
        saved_as: file.filename,
        originalname: file.originalname,
        size: file.size, 
   });
});

router.get("/:id", (req, res) => {
    return res.send({});
})

router.delete("/:id", (req, res) => {
    return res.send({})
})

router.delete("id", (req, res) => {
    return res.send({message: "All files has been deleted"})

})

module.exports = router;