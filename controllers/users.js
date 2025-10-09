const User = require("../models/user.js")


module.exports.showSignup=(req, res) => {
    res.render("users/signup.ejs")
}
module.exports.postSignupData=async (req, res) => {
    try {
        let { username, email, password } = req.body;
        let newUser = new User({
            email,
            username
        });
        let registeredUser = await User.register(newUser, password);
        console.log(registeredUser);
        req.login(registeredUser, (err)=>{
            if(err){
                return next(err)
            }
        req.flash("success", "Welcome to Wanderlust!");
        res.redirect("/listings")
        })

    }
    catch (e) {
        req.flash("error", e.message)
        res.redirect("signup")
    }
}

module.exports.showLogin = (req, res) => {
    res.render("users/login.ejs")
}

module.exports.checkLoginInfo = async (req, res) => {
        req.flash("success", "welcome back to wanderlust!");
        let redirectUrl = res.locals.redirectUrl || "/listings"
        res.redirect(redirectUrl)
    }

module.exports.logoutUser = (req,res,next)=>{
    req.logout((err) =>{
        if(err){
            return next(err)
        }
        req.flash("success", "you are logged out!");
        res.redirect("/listings")
    })
}