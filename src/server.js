const authRoutes = require("../routes/authRoutes");
const authMiddleware = require("../middleware/authMiddleware");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const sequelize = require("../database/db");
const User = require("../models/User");
const Report = require("../models/Report");
const reportRoutes = require("../routes/reportRoutes");



dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/reports", reportRoutes);
app.use("/uploads", express.static("uploads"));




// SQLite connection + table sync
sequelize
.authenticate()
.then(() => {
    console.log("SQLite connected");
    return sequelize.sync();
})
.then(() => console.log("Database synced"))
.catch((err) => console.error("DB error:", err));

// test route
app.get("/", (req, res) => {
    res.send("Backend server is running");
});

app.get("/api/protected", authMiddleware, (req, res) => {
    res.json({
        message: "Access granted",
        userId: req.userId,
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
