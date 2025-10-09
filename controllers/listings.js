const Listing = require("../models/listing")
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const map_token = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({accessToken: map_token})

module.exports.index=async (req, res) => {
    let allListings = await Listing.find({});

    res.render("listings/index.ejs", { listings: allListings });
}

module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
}

module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findById(id).populate({path:"reviews",populate:{ path: "author" }}).populate("owner");
    if (!listing) {
        req.flash("error", "Listing you requested for does not exist!");
        res.redirect("/listings");
    }
    console.log(listing)
    res.render("listings/show.ejs", { listing });
}

module.exports.createListings = async (req, res) => {
    let response= await geocodingClient
       .forwardGeocode({
        query: req.body.location,
        limit:1,
       })
       .send();

    let { title, description, price, location, country } = req.body;
    let newListing = new Listing({
        title,
        description,
        image: { url: req.file.path, filename: req.file.filename },
            price,
            location,
            country
        });
        newListing.owner= req.user._id;
        newListing.geometry = response.body.features[0].geometry;
        let savedlist=await newListing.save();
        req.flash("success", "New Listing Created!")
        console.log(savedlist);
        res.redirect("/listings");
}

module.exports.editListing = async (req,res) => {
    let {id} = req.params;
    let listing = await Listing.findById(id);
    if (!listing) {
        throw new ExpressError(404, "Listing not found");
    }
    res.render("listings/edit.ejs", { listing });
}

module.exports.updateListings = async (req, res) => {
    let { id } = req.params;
    let { title, description, image, price, location, country } = req.body;
    let listing = await Listing.findByIdAndUpdate(id, {
            title,
            description,
            image: { url: req.file.path, filename: req.file.filename },
            price,
            location,
            country
        }, { new: true });
        if (!listing) {
            return res.status(404).send("Listing not found");
        }
        req.flash("success", "Listing Edited!")
        res.redirect(`/listings/${listing._id}`);
    }

module.exports.deleteListing =async (req, res) => {
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    if (!deletedListing) {
        throw new ExpressError(404, "Listing not found");
    }
                req.flash("success", "Listing Deleted!")
    res.redirect("/listings");
}