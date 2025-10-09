const mongoose = require('mongoose')
const Schema = mongoose.Schema
const Review = require('./review.js')
const User = require("./user.js")

const listingSchema = new Schema({
    title: { type: String },
    description: { type: String },
    image: {
        filename: { type: String, default: "listingimage" },
        url: {
            type: String,
            default: "https://images.pexels.com/photos/3769138/pexels-photo-3769138.jpeg"
        }
    },
    price: {
        type: Number,
        required: [true, 'Price is required'],
        min: [1, 'Price must be greater than zero']
    },
    location: { type: String },
    country: { type: String },
    reviews: [{
        type: Schema.Types.ObjectId,
        ref: "Review"
    }],
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User"
    },
    geometry: {
        type: {
            type: String,
            enum: ["Point"],
        },
        coordinates: {
            type: [Number],
        }
    }
})

listingSchema.post('findOneAndDelete', async (listing) => {
    if (listing) {
        await Review.deleteMany({ _id: { $in: listing.reviews } })
    }
})

module.exports = mongoose.model('Listing', listingSchema)
