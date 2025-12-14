const express = require("express");
const cors = require("cors");

// Routes
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const trainerRoutes = require("./routes/trainer.routes");
const planRoutes = require("./routes/plan.routes");
const subscriptionRoutes = require("./routes/subscription.routes");

// Middleware
const authMiddleware = require("./middleware/auth.middleware");
const roleMiddleware = require("./middleware/role.middleware");

const app = express();
const PORT = 5000;
app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
  res.send("✅ FitPlanHub Backend Server is Running");
});

app.use("/api/auth", authRoutes);
app.use("/api/users", authMiddleware, userRoutes);

app.use(
  "/api/trainers",
  authMiddleware,
  roleMiddleware("trainer"),
  trainerRoutes
);
app.use(
  "/api/plans",
  authMiddleware,
  roleMiddleware("trainer"),
  planRoutes
);
app.use(
  "/api/subscriptions",
  authMiddleware,
  roleMiddleware("user"),
  subscriptionRoutes
);



app.use((req, res) => {
  res.status(404).json({ message: "❌ Route Not Found" });
});
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
