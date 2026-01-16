if (process.env.NODE_ENV != "production") {
  require("dotenv").config();
}

const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const session = require("express-session");
const MongoStore = require("connect-mongo").default;
const flash = require("connect-flash");
const passport = require("passport");
const localStrategy = require("passport-local");
const User = require("./models/user.js");

const dbUrl = process.env.ATLAS_DB_URL;

const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));

//Mongoose Setup
const mongoose = require("mongoose");
const user = require("./models/user.js");
main()
  .then(() => {
    console.log("Successful Connection");
  })
  .catch((err) => console.log(err));

async function main() {
  let res = await mongoose.connect(dbUrl);
}

const store = new MongoStore({
  mongoUrl: dbUrl,
  touchAfter: 24 * 3600,
});

const sessionOptions = {
  store,
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
    path: "/",
    // _expires: Date.now() + 1000 * 60 * 60 * 24 * 3, //after 3 days -- Express uses expires internally via maxAge.
    maxAge: 1000 * 60 * 60 * 24 * 3,
    httpOnly: true, //To prevent cross scripting attacks
  },
};

// app.get("/", (req, res) => {
//   res.send("Home Page");
// });

store.on("error", () => {
  console.log("Error in Mongo Session Store");
});

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
//use static authenticate method of model in LocalStrategy
passport.use(new localStrategy(User.authenticate()));
//use static serialize and deserialize of model for passport session support
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

//Middleware to flash message and store local variables
app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  next();
});

app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);

//To handle requests to invalid routes
app.use((req, res, next) => {
  next(new ExpressError(404, "Page Not Found!"));
});

// Error-handling middleware
app.use((err, req, res, next) => {
  let {
    status = 500,
    name = "Error",
    message = "Opps! Something went wrong!",
  } = err;
  res.status(status).render("error.ejs", { name, message });
});

app.listen(port, () => {
  console.log("App listening on port 8080");
});
