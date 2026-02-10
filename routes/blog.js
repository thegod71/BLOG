const { Router } = require("express");
const router = Router();
const Blog = require("../models/blog");
const multer = require("multer");
const path = require("path");
const Comment = require("../models/comment");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve(`./public/uploads/`));
  },
  filename: function (req, file, cb) {
    const fileName = `${Date.now()}-${file.originalname}`;
    cb(null, fileName);
  },
});

const upload = multer({ storage: storage }); // ya bus instace pass krna hai bus

router.get("/add-new", (req, res) => {
  return res.render("addBlog", {
    user: req.user,
  });
});

router.get("/:id", async (req, res) => {
  // dyanmically id ke basis pr blog show krna hai
  const blog = await Blog.findById(req.params.id).populate("createdBy"); // populate se user ka data bhi mil jayega kui ki mongo etna smart hai  ki wo createdBy may  jo user hai uska data bhi de dega
  // console.log("createdBy field:", blog.createdBy);
  console.log("Blog details imager:", blog.createdBy.fullName);

  const comments = await Comment.find({ blogId: req.params.id }).populate(
    "createdBy",
  );
  return res.render("blog", {
    blog,
    user: req.user,
    comments,
  });
});

router.post("/", upload.single("coverImage"), async (req, res) => {
  const { title, body } = req.body;
  // console.log("REQ.USER:", req.user);

  const blog = await Blog.create({
    body,
    title,
    createdBy: req.user.id,
    coverImageUrl: `/uploads/${req.file.filename}`,
  });
  // console.log("New blog created:", blog);
  return res.redirect(`/blog/${blog._id}`);
});

router.post("/comment/:blogId", async (req, res) => {
  await Comment.create({
    content: req.body.content,
    blogId: req.params.blogId,
    createdBy: req.user.id,
  });
  return res.redirect(`/blog/${req.params.blogId}`);
});

module.exports = router;
