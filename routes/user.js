const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const userController = require("../controllers/users.js");

//Register new user - Render signup form and save to db
router
  .route("/signup")
  .get(userController.renderSignupForm)
  .post(wrapAsync(userController.signup));

//Login - Render login form and authenticate User
router
  .route("/login")
  .get(userController.renderLoginForm)
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login", //redirect if auth fails
      failureFlash: true, // flash message if auth fails
    }), //route middleware to authenticate requests
    wrapAsync(userController.login)
  );

//Logout
router.get("/logout", userController.logout);

module.exports = router;
