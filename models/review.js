const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const reviewSchema = new Schema({
  comment: { type: String, required: true },
  rating: { type: Number, min: 1, max: 5, required: true },
  cleanliness: { type: Number, min: 1, max: 5, required: true },
  accuracy: { type: Number, min: 1, max: 5, required: true },
  communication: { type: Number, min: 1, max: 5, required: true },
  location: { type: Number, min: 1, max: 5, required: true },
  value: { type: Number, min: 1, max: 5, required: true },
  // createdAt: {
  //   type: date,
  //   default: Date.now(),
  // },
  author: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
});

module.exports = mongoose.model("Review", reviewSchema);
