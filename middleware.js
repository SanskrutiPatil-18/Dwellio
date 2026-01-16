const Listing = require("./models/listing.js");
const Review = require("./models/review.js");
const { listingSchema } = require("./schema.js"); // joi schemas for validation
const { reviewSchema } = require("./schema.js"); // joi schemas for validation
const ExpressError = require("./utils/ExpressError.js");

//Request → isLoggedIn → next() → route handler → render new.ejs
//Request → !isLoggedIn → redirect to /login → STOP
module.exports.isLoggedIn = (req, res, next) => {
  if (!req.isAuthenticated()) {
    //save redirect url
    req.session.redirectUrl = req.originalUrl;
    req.flash("error", "Login to to make changes!");
    return res.redirect("/login");
  }
  next();
};

//By default passport deletes the the values in req object after login authentication is done so we need to save the redirect url locally
module.exports.saveRedirectUrl = (req, res, next) => {
  if (req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
  }
  next();
};

//Check if user is owner of listing
module.exports.isOwner = async (req, res, next) => {
  let { id } = req.params;
  let listing = await Listing.findById(id);
  if (!listing.owner._id.equals(req.user._id)) {
    req.flash("error", "You are not authorized to edit the listing.");
    return res.redirect(`/listings/${id}`);
  }
  next();
};

//Check if user is author of review
module.exports.isAuthor = async (req, res, next) => {
  let { id, reviewId } = req.params;
  let review = await Review.findById(reviewId);
  if (!req.user || !review.author._id.equals(req.user._id)) {
    req.flash("error", "You are not authorized to delete this review.");
    return res.redirect(`/listings/${id}`);
  }
  next();
};

//Custom middleware to validate listing schema
module.exports.validateListing = async (req, res, next) => {
  let { error } = listingSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  }
  next();
};

//Custom middleware to validate review schema
module.exports.validateReview = (req, res, next) => {
  let { error } = reviewSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};
