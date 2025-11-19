const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  provider: { type: String, default: "local" },
  providerId: { type: String },
  name: String,
  email: { type: String, unique: true },
  passwordHash: String,
});

module.exports = mongoose.model("User", userSchema);
