const express = require("express");
const path = require("path");
const userRoute = require("./routes/user");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const blogRoute = require("./routes/blog");
const Blog = require("./models/blog");

const {
  checkForAuthenticationCookie,
} = require("./middlewares/authentication");

const app = express();
const PORT = 3001;

mongoose.connect("mongodb://localhost:27017/blogify").then(() => {
  console.log("Connected to MongoDB");
});

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.use(express.urlencoded({ extended: false })); // beacause we want to access the data from the form in req.body
app.use(cookieParser());
app.use(checkForAuthenticationCookie("token")); // this middleware will check for the presence of the token cookie and validate it, if valid it will attach the user payload to the req object as req.user, if not valid it will just call next() and move on to the next middleware or route handler
// token aaya hai user jb signin krta hai tb,
app.use(express.static(path.resolve("./public"))); // this is used to serve static files like css and js files from the public folder

app.get("/", async (req, res) => {
  const allBlogs = await Blog.find({}); // populate is used to get the user details from the user collection based on the createdBy field which is a reference to the user collection

  res.render("home", {
    user: req.user,
    blogs: allBlogs,
  });
});

app.use("/user", userRoute); // we use this route for user related routes like signin and signup
app.use("/blog", blogRoute); // we use this route for blog related routes like add-blog and all other blog related routes

app.listen(PORT, () => {
  console.log(`Server is running on port  http://localhost:${PORT}`);
});
