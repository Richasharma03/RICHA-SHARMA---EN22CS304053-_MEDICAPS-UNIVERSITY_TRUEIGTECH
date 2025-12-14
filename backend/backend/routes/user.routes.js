const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();
const usersFile = path.join(__dirname, "../data/users.json");
const readUsers = () =>
  fs.existsSync(usersFile)
    ? JSON.parse(fs.readFileSync(usersFile, "utf8"))
    : [];

router.get("/", (req, res) => {
  res.json(readUsers());
});

module.exports = router;
