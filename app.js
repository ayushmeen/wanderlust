const express = require("express")
const mongoose = require("mongoose")
const path = require("path")
const methodOverride = require("method-override");
const app = express()
const ejsMate = require("ejs-mate");
const listings = require("./routes/listing.js");
const reviews = require("./routes/reviews.js");
const session = require("express-session");
const flash = require("connect-flash");


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "public")));

const sessionOptions = {
    secret: "mysupersecret",
    resave: false,
    saveUninitialized: true ,
    cookie: {
        expires: Date.now() +7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
    }
};

app.get("/", (req, res) => {
    res.send("Welcome to the WanderLust API")
})

app.use(session(sessionOptions));
app.use(flash());

app.use((req,res,next) =>{
    res.locals.success = req.flash("success")
    res.locals.error = req.flash("error")
    next();
})

const Mongo_url = 'mongodb://127.0.0.1:27017/wanderlust'
main().then(() => {
    console.log("Connected to MongoDB");
}).catch(err => console.log(err));

async function main() {
    await mongoose.connect(Mongo_url);
}



app.use("/listings", listings);
app.use("/listings/:id/reviews", reviews);



app.use((err, req, res, next) => {
    let { statusCode = 500, message = "Internal Server Error" } = err;
    console.log(err)
    res.render("error.ejs", { message, statusCode });
});

app.listen(8080, () => {
    console.log("Server is running on port 8080")
})