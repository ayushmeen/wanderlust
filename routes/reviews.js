const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync = require("../utils/wrapAsync.js");
const validateReview = require("../utils/validatereview.js");
const { isLoggedIn, isauthor  } = require("../utils/isLoggedIn.js")
const reviewController = require("../controllers/reviews.js")


// create reviews
router.post("/",isLoggedIn, validateReview, wrapAsync(reviewController.createReview));

// delete review
router.delete("/:reviewId",isLoggedIn,isauthor, wrapAsync(reviewController.deletingReview))

module.exports= router