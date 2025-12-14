const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();
const plansFile = path.join(__dirname, "../data/plans.json");

const readPlans = () =>
  fs.existsSync(plansFile)
    ? JSON.parse(fs.readFileSync(plansFile, "utf8"))
    : [];


router.get("/", (req, res) => {
  res.json(readPlans());
});

module.exports = router;
