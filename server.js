const express = require("express");
const path = require("path");
const workingHours = require("./middleware/workingHours");


console.log("Server file started...");

const app = express();

// Set EJS as template engine
app.set("view engine", "ejs");

// Static folder for CSS
app.use(express.static(path.join(__dirname, "public")));

// Use custom middleware
app.use(workingHours);

// Routes
app.get("/", (req, res) => {
  res.render("home");
});

app.get("/services", (req, res) => {
  res.render("services");
});

app.get("/contact", (req, res) => {
  res.render("contact");
});

// Server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

