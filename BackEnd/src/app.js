const express = require("express");
const cors = require("cors");

const app = express();
const allowedOrigin = process.env.CLIENT_URL || "http://localhost:3001";

app.set("trust proxy", 1);
app.use(cors({
    origin: allowedOrigin,
    credentials: true
}));
app.use(express.json({ limit: "1mb" }));

app.use("/health", require("./routes/health.routes"));

app.use("/auth", require("./routes/auth.routes"));

const aiRoutes = require("./routes/ai.routes");
app.use("/ai", aiRoutes);

app.use("/api/submissions", require("./routes/submission.routes"));

module.exports = app;
