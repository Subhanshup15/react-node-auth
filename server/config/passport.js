const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const GitHubStrategy = require("passport-github2").Strategy;
const bcrypt = require("bcrypt");
const User = require("../models/User");

module.exports = function (app, env) {
  // Local Strategy
  passport.use(
    new LocalStrategy(
      { usernameField: "email" },
      async (email, password, done) => {
        const user = await User.findOne({ email });
        if (!user) return done(null, false, { message: "User not found" });

        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) return done(null, false, { message: "Wrong password" });

        return done(null, user);
      }
    )
  );

  // Google OAuth
  passport.use(
    new GoogleStrategy(
      {
        clientID: env.GOOGLE_CLIENT_ID,
        clientSecret: env.GOOGLE_CLIENT_SECRET,
        callbackURL: `${env.BACKEND_URL}/auth/google/callback`,
      },
      async (accessToken, refreshToken, profile, done) => {
        const email = profile.emails[0].value;

        let user = await User.findOne({ email });
        if (!user) {
          user = await User.create({
            provider: "google",
            providerId: profile.id,
            email,
            name: profile.displayName,
          });
        }

        return done(null, user);
      }
    )
  );

  // GitHub OAuth
  passport.use(
    new GitHubStrategy(
      {
        clientID: env.GITHUB_CLIENT_ID,
        clientSecret: env.GITHUB_CLIENT_SECRET,
        callbackURL: `${env.BACKEND_URL}/auth/github/callback`,
      },
      async (accessToken, refreshToken, profile, done) => {
        const email = profile.emails[0].value;

        let user = await User.findOne({ email });
        if (!user) {
          user = await User.create({
            provider: "github",
            providerId: profile.id,
            email,
            name: profile.username,
          });
        }

        return done(null, user);
      }
    )
  );

  app.use(passport.initialize());
};
