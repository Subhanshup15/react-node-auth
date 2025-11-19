const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const makeToken = (user) =>
  jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

exports.register = async (req, res) => {
  const { name, email, password } = req.body;

  let existing = await User.findOne({ email });
  if (existing) return res.status(400).json({ message: "Email exists" });

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    passwordHash,
  });

  const token = makeToken(user);
  res.json({ token, user });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  let user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "Not found" });

  let valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) return res.status(400).json({ message: "Wrong password" });

  const token = makeToken(user);
  res.json({ token, user });
};

exports.oauthSuccess = async (req, res) => {
  const user = req.user;
  const token = makeToken(user);

  return res.redirect(
    `${process.env.FRONTEND_URL}/oauth-callback?token=${token}`
  );
};
