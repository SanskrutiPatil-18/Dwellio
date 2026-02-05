const Listing = require("../models/listing.js"); // listing model

module.exports.index = async (req, res) => {
  const location = req.query.search?.trim();
  let allListings,
    errorMsg = null;

  if (location) {
    allListings = await Listing.find({
      location: { $regex: location, $options: "i" },
    });

    if (allListings.length === 0) {
      errorMsg = "No listings found for this location";
      allListings = await Listing.find({});
    }
  } else {
    allListings = await Listing.find({});
  }
  res.render("listings/index.ejs", { allListings, errorMsg });
};

module.exports.search = async (req, res) => {
  const location = req.query.search?.trim();
  let listings;

  if (location) {
    listings = await Listing.find({
      location: { $regex: location, $options: "i" },
    });

    if (listings.length === 0) {
      req.flash("error", "No listings found for this location");
    }
  } else {
    listings = await Listing.find({});
  }

  res.render("listings/index.ejs", { listings });
};

module.exports.renderNewForm = (req, res) => {
  res.render("listings/new.ejs");
};

module.exports.showListing = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id)
    .populate({
      path: "reviews",
      populate: {
        path: "author",
      },
    })
    .populate("owner");
  if (!listing) {
    req.flash("error", "Requested listing does not exist.");
    return res.redirect("/listings");
  }
  res.render("listings/show.ejs", { listing });
};

module.exports.createListing = async (req, res, next) => {
  if (!req.file) {
    throw new ExpressError("Image upload is required", 400);
  }
  const newListing = new Listing(req.body.listing);
  newListing.owner = req.user._id;
  newListing.image = {
    filename: req.file.filename,
    url: req.file.path,
  };

  await newListing.save();
  req.flash("success", "New Listing Created!");
  res.redirect("/listings");
};

module.exports.renderEditForm = async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "Requested listing does not exist.");
    return res.redirect("/listings");
  }
  let ogImageUrl = listing.image.url;
  ogImageUrl = ogImageUrl.replace("/upload", "/upload/w_250");
  res.render("listings/edit.ejs", { listing, ogImageUrl });
};

module.exports.updateListing = async (req, res) => {
  const { id } = req.params;

  const listing = await Listing.findByIdAndUpdate(
    id,
    { ...req.body.listing },
    { new: true },
  );

  //Only update image IF a new one is uploaded
  if (typeof req.file !== "undefined") {
    listing.image = {
      url: req.file.path,
      filename: req.file.filename,
    };
    await listing.save();
  }
  req.flash("success", "Listing Updated!");
  res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res) => {
  let { id } = req.params;
  // let listing = await Listing.findById(id);
  await Listing.findByIdAndDelete(id);
  req.flash("success", "Listing Deleted!");
  res.redirect("/listings");
};
