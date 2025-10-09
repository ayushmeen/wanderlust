const express = require("express");
const router = express.Router();
const {saveRedirectUrl} = require("../utils/isLoggedIn.js");
const userController = require("../controllers/users.js")
const passport = require("passport")


router
.route("/signup")
.get(userController.showSignup)
.post(userController.postSignupData);

router
.route("/login")
.get(userController.showLogin)
.post(saveRedirectUrl, passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
}),userController.checkLoginInfo)

router.get("/logout", userController.logoutUser)

module.exports = router;