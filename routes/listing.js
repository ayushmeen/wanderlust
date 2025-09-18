const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const validateListing = require("../utils/validateListing.js");
const Listing = require("../models/listing.js")



router.get("/", wrapAsync(async (req, res) => {
    let allListings = await Listing.find({});

    res.render("listings/index.ejs", { listings: allListings });
}))

router.get("/new", (req, res) => {
    res.render("listings/new.ejs");
})
router.post("/", validateListing, wrapAsync(async (req, res) => {
    let { title, description, image, price, location, country } = req.body;
    let newListing = new Listing({
        title,
        description,
        image: { url: image },
            price,
            location,
            country
        });
        
        await newListing.save();
        req.flash("success", "New Listing Created!")
        console.log(newListing);
        res.redirect("/listings");
}));

router.get("/:id", wrapAsync(async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findById(id).populate("reviews");
    if (!listing) {
        req.flash("error", "Listing you requested for does not exist!");
        res.redirect("/listings");
    }
    res.render("listings/show.ejs", { listing });
}));


router.get("/:id/edit",wrapAsync(async (req,res) => {
    let {id} = req.params;
    let listing = await Listing.findById(id);
    if (!listing) {
        throw new ExpressError(404, "Listing not found");
    }
    res.render("listings/edit.ejs", { listing });
}));

router.put("/:id", wrapAsync(async (req, res) => {
    let { id } = req.params;
    let { title, description, image, price, location, country } = req.body;
    let listing = await Listing.findByIdAndUpdate(id, {
            title,
            description,
            image: { url: image },
            price,
            location,
            country
        }, { new: true });
        if (!listing) {
            return res.status(404).send("Listing not found");
        }
        req.flash("success", "Listing Edited!")
        res.redirect(`/listings/${listing._id}`);
    } ));

router.delete("/:id", wrapAsync(async (req, res) => {
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    if (!deletedListing) {
        throw new ExpressError(404, "Listing not found");
    }
                req.flash("success", "Listing Deleted!")
    res.redirect("/listings");
}));

module.exports = router;