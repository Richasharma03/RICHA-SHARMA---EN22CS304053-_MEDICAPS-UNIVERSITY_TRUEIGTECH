// server.js
// FitPlanHub Backend Server (FINAL WITH MIDDLEWARES & UTILS)

const express = require("express");
const cors = require("cors");

// ===== Routes =====
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const trainerRoutes = require("./routes/trainer.routes");
const planRoutes = require("./routes/plan.routes");
const subscriptionRoutes = require("./routes/subscription.routes");

// ===== Middlewares =====
const authMiddleware = require("./middleware/auth.middleware");
const roleMiddleware = require("./middleware/role.middleware");

const app = express();
const PORT = 5000;

// ===== Global Middleware =====
app.use(cors());
app.use(express.json());

// ===== Test Route =====
app.get("/", (req, res) => {
  res.send("✅ FitPlanHub Backend Server is Running");
});

// ======================================================
// ======================= ROUTES =======================
// ======================================================

// 🔓 Auth Routes (Login & Signup)
// Uses utils/token.js + utils/fileHandler.js internally
app.use("/api/auth", authRoutes);

// 🔐 User Routes (Any logged-in user)
app.use("/api/users", authMiddleware, userRoutes);

// 🔐 Trainer Routes (Only trainer role)
app.use(
  "/api/trainers",
  authMiddleware,
  roleMiddleware("trainer"),
  trainerRoutes
);

// 🔐 Plan Routes (Only trainer can create/manage plans)
app.use(
  "/api/plans",
  authMiddleware,
  roleMiddleware("trainer"),
  planRoutes
);

// 🔐 Subscription Routes (Only user role)
app.use(
  "/api/subscriptions",
  authMiddleware,
  roleMiddleware("user"),
  subscriptionRoutes
);

// ======================================================
// ===================== 404 HANDLER ====================
// ======================================================
app.use((req, res) => {
  res.status(404).json({ message: "❌ Route Not Found" });
});

// ======================================================
// ==================== START SERVER ====================
// ======================================================
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
