const Listing = require("../models/listing.js"); // listing model
const Review = require("../models/review.js"); // review model

module.exports.createReview = async (req, res) => {
  let listing = await Listing.findById(req.params.id);
  let newReview = new Review(req.body.review);
  newReview.author = req.user._id; //Add current usr as author of review
  listing.reviews.push(newReview); //Add new review to the reviews array

  await newReview.save();
  await listing.save();

  req.flash("success", "New Review Added!");
  console.log("New Review Saved!");
  res.redirect(`/listings/${listing._id}`);
};

module.exports.destroyReview = async (req, res) => {
  let { id, reviewId } = req.params;
  await Review.findByIdAndDelete(reviewId);
  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  req.flash("success", "Review Deleted!");
  res.redirect(`/listings/${id}`);
};
