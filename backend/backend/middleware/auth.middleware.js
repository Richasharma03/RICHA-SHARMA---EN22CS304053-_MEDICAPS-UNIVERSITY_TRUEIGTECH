const fs = require("fs");
const path = require("path");

const usersFile = path.join(__dirname, "../data/users.json");

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  const userId = parseInt(authHeader); 

  if (!fs.existsSync(usersFile)) {
    return res.status(401).json({ message: "Invalid token" });
  }

  const users = JSON.parse(fs.readFileSync(usersFile, "utf8"));
  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(401).json({ message: "Invalid user" });
  }

  req.user = user;
  next();
};
