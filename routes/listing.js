const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const validateListing = require("../utils/validateListing.js");
const { isLoggedIn,isowner  } = require("../utils/isLoggedIn.js")
const listingcontroller = require("../controllers/listings.js")
const multer = require("multer")
const {storage} = require("../cloudConfig.js")
const upload = multer({storage})

router
.route("/")
.get(wrapAsync(listingcontroller.index))
.post(validateListing, upload.single("image"), wrapAsync(listingcontroller.createListings));

// new listing 
router.get("/new", isLoggedIn,listingcontroller.renderNewForm)

router
.route("/:id")
.get(isLoggedIn, wrapAsync(listingcontroller.showListing))
.put(isLoggedIn,isowner, upload.single("image"), wrapAsync(listingcontroller.updateListings))
.delete(isLoggedIn, wrapAsync(listingcontroller.deleteListing));

router.get("/:id/edit", isLoggedIn, wrapAsync(listingcontroller.editListing));

module.exports = router;