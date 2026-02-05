require("dotenv").config(); // make sure this is at the very top

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

async function main() {
  await mongoose.connect(
    "mongodb+srv://sanskruti:1VSrDC2is6C06kv2@cluster0.j0scsu5.mongodb.net/?appName=Cluster0"
  );
  console.log("MongoDB connected");

  // Seed the database AFTER successful connection
  await initDB();
  mongoose.connection.close();
}

const initDB = async () => {
  await Listing.deleteMany({});
  console.log("Listings cleared");

  const listingsWithOwner = initData.data.map((obj) => ({
    ...obj,
    owner: "69690b7e7cc166c644cc81ac",
    reviews: [],
  }));

  await Listing.insertMany(listingsWithOwner);
  console.log("Listings seeded successfully");
};

// Run
main().catch((err) => console.error(err));
