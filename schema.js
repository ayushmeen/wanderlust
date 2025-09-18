const Joi = require('joi');

const listingJoiSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().required(),
  image:Joi.string().allow("", null),
  price: Joi.number()
    .min(1)
    .required()
    .messages({
      'number.base': `"price" should be a number`,
      'number.min': `"price" must be greater than zero`,
      'any.required': `"price" is required`
    }),
  location: Joi.string().required(),
  country: Joi.string().required()
});

module.exports = { listingJoiSchema };

module.exports.reviewJoiSchema = Joi.object({
  review: Joi.object({
    rating: Joi.number().min(1).max(5).required(),
    comment: Joi.string().required()
  })
})
