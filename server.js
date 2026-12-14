require("dotenv").config(); // loads MONGO_CONNECTION_STRING and PORT from .env
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");

const homePageRoutes = require("./routes/home-page-routes");
const tripRoutes = require("./routes/trip-routes");

const app = express();
const PORT = process.env.PORT || 3000;

// Use EJS templates from the /views folder
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Read form data (req.body) and serve files in /public (CSS)
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/", homePageRoutes); // home page with the form
app.use("/trips", tripRoutes); // everything about saved trips

// Any other URL gets the error page
app.use((req, res) => {
  res.status(404).render("error-page", { message: "Page not found." });
});

// Connect to MongoDB first, then start listening
async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_CONNECTION_STRING);
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
      console.log("Type exit to end server");
    });
  } catch (error) {
    console.error("Could not connect to MongoDB:", error.message);
    process.exit(1);
  }
}


process.stdin.setEncoding("utf8");
process.stdin.on("data", (input) => {
  const command = input.trim().toLowerCase();
  if (command === "exit") {
    console.log("Stopping server...");
    process.exit(0);
  }
});
startServer();
