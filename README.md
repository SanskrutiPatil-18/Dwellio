# 🏠 Dwellio – Airbnb Inspired Full Stack Web Application

## 📌 Overview

**Dwellio** is a full-stack web application inspired by Airbnb that allows users to explore property listings, create their own listings, book stays, and leave reviews.

The project is built using the **MERN backend stack (MongoDB, Express, Node.js)** with **EJS for server-side rendering**, following **RESTful API architecture** and **MVC design pattern**.


---

## 🚀 Features

### 👤 User Features

* User Signup & Login Authentication
* Secure Session Handling
* Role-Based Access Control
* Flash Messages for User Feedback

### 🏡 Listing Features

* Create Property Listings
* Upload Listing Images (Cloud Storage Integration)
* Edit & Delete Listings
* Search Listings by Location
* View Detailed Listing Pages

### ⭐ Review & Booking Features

* Add Reviews & Ratings
* Delete Own Reviews

---

## 🛠 Tech Stack

### 💻 Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

### 🎨 Frontend

* EJS (Embedded JavaScript Templates)
* CSS
* JavaScript

### ☁️ Other Tools & Services

* Cloudinary (Image Storage)
* Express Session & Flash
* Passport.js (Authentication)

---

## 📂 Project Structure

```
Dwellio
├─ controllers
│  ├─ listings.js
│  ├─ reviews.js
│  └─ users.js
├─ init
│  ├─ data.js
│  └─ index.js
├─ models
│  ├─ listing.js
│  ├─ review.js
│  └─ user.js
├─ public
│  ├─ css
│  │  ├─ rating.css
│  │  └─ style.css
│  └─ js
│     └─ script.js
├─ routes
│  ├─ listing.js
│  ├─ review.js
│  └─ user.js
├─ utils
│  ├─ ExpressError.js
│  └─ wrapAsync.js
├─ views
│  ├─ includes
│  │  ├─ flash.ejs
│  │  ├─ footer.ejs
│  │  └─ navbar.ejs
│  ├─ layouts
│  │  └─ boilerplate.ejs
│  ├─ listings
│  │  ├─ edit.ejs
│  │  ├─ index.ejs
│  │  ├─ new.ejs
│  │  └─ show.ejs
│  ├─ users
│  │  ├─ login.ejs
│  │  └─ signup.ejs
│  └─ error.ejs
├─ app.js
├─ cloudConfig.js
├─ middleware.js
├─ schema.js
├─ package.json
└─ README.md
```

---

## 🧠 Architecture

### 📌 MVC Pattern

* **Models** → Database schemas and data logic
* **Views** → EJS templates (UI rendering)
* **Controllers** → Business logic and request handling

### 📌 RESTful Design

* GET → Fetch listings / pages
* POST → Create listings / reviews / users
* PUT → Update listings
* DELETE → Remove listings / reviews

---

## 🔐 Authentication & Authorization

* Passport.js Local Strategy
* Session-based Authentication
* Protected Routes using Middleware
* Role-based Access for Listing & Review Ownership

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/dwellio.git
cd dwellio
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Setup Environment Variables

Create `.env` file:

```
ATLAS_DB_URL=your_mongodb_connection_string
CLOUDINARY_CLOUD_NAME=xxx
CLOUDINARY_KEY=xxx
CLOUDINARY_SECRET=xxx
SESSION_SECRET=xxx
```

### 4️⃣ Run Application

```bash
node app.js
```

or

```bash
nodemon app.js
```

---

## 📈 Future Improvements

* Booking Flow
* Real-time Booking Availability
* Payment Gateway Integration
* Wishlist / Favorites Feature
* Advanced Filters (Price, Rating, Amenities)
* Map Integration (Location-based Search)
* AI-based Listing Recommendations

---

## 👩‍💻 Author


**Sanskruti Patil**

Computer Engineering Undergraduate | MERN & AI Enthusiast

---

## 📜 License

This project is for educational and portfolio purposes.

---
