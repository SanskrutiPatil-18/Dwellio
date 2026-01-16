//Schema for server side validation using joi

const Joi = require("joi");

module.exports.listingSchema = Joi.object({
  listing: Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    location: Joi.string().required(),
    country: Joi.string().required(),
    price: Joi.number().required().min(0),
  }).required(),
});

module.exports.reviewSchema = Joi.object({
  review: Joi.object({
    comment: Joi.string().required(),
    rating: Joi.number().required().min(1).max(5),
    cleanliness: Joi.number().required().min(1).max(5),
    accuracy: Joi.number().required().min(1).max(5),
    communication: Joi.number().required().min(1).max(5),
    location: Joi.number().required().min(1).max(5),
    value: Joi.number().required().min(1).max(5),
  }).required(),
});
