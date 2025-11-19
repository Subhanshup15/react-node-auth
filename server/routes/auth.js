const express = require("express");
const router = express.Router();
const passport = require("passport");
const controller = require("../controllers/authController");

// Register & Login
router.post("/register", controller.register);
router.post("/login", controller.login);

// Google OAuth
router.get("/google", passport.authenticate("google", { scope: ["email", "profile"] }));

router.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  controller.oauthSuccess
);

// GitHub OAuth
router.get("/github", passport.authenticate("github", { scope: ["user:email"] }));

router.get(
  "/github/callback",
  passport.authenticate("github", { session: false }),
  controller.oauthSuccess
);

module.exports = router;
