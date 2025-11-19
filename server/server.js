require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const passportInit = require("./config/passport");
const authRoutes = require("./routes/auth");

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));
app.use(bodyParser.json());

// Database connect
mongoose.connect(process.env.MONGO_URI).then(() => console.log("MongoDB connected"));

// Passport init
passportInit(app, process.env);

// Routes
app.use("/auth", authRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log("Server running on port", PORT));
