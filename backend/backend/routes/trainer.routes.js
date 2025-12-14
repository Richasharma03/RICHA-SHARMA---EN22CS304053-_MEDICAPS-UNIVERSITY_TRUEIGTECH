const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();
const trainersFile = path.join(__dirname, "../data/trainers.json");
const readTrainers = () =>
  fs.existsSync(trainersFile)
    ? JSON.parse(fs.readFileSync(trainersFile, "utf8"))
    : [];

router.get("/", (req, res) => {
  res.json(readTrainers());
});

module.exports = router;
