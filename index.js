const express = require("express");
const path = require("path");
const app = express();
const PORT = 3001;
const userRoute = require("./routes/user");
const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/blogify").then(() => {
  console.log("Connected to MongoDB");
});

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.use(express.urlencoded({ extended: false })); // beacause we want to access the data from the form in req.body
app.get("/", (req, res) => {
  res.render("home");
});

app.use("/user", userRoute); // we use this route for user related routes like signin and signup

app.listen(PORT, () => {
  console.log(`Server is running on port  http://localhost:${PORT}`);
});
