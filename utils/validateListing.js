const { listingJoiSchema } = require('../schema');
const ExpressError = require('./ExpressError');

const validateListing = (req, res, next) => {
    let { error } = listingJoiSchema.validate(req.body);
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    }
    else {
        next();
    }
}

module.exports = validateListing;