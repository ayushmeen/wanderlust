const { reviewJoiSchema } = require('../schema');
const ExpressError = require('./ExpressError');

const validateReview = (req, res, next) => {
    let { error } = reviewJoiSchema.validate(req.body);
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    }
    else {
        next();
    }
}

module.exports = validateReview;