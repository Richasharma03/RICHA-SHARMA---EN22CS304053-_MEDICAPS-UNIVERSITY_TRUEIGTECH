const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();
const subsFile = path.join(__dirname, "../data/subscriptions.json");
const readSubs = () =>
  fs.existsSync(subsFile)
    ? JSON.parse(fs.readFileSync(subsFile, "utf8"))
    : [];

router.get("/", (req, res) => {
  res.json(readSubs());
});

module.exports = router;
