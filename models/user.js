const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose").default;

const userSchema = new Schema({
  email: { type: String, required: true },
});

//passport-local-mongoose adds username, salt value and password by default
userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);
