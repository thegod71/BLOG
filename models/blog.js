const { Schema, model } = require("mongoose");

const blogSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    body: {
      type: String,
      required: true,
    },
    coverImageUrl: {
      type: String,
      required: false,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      // ya ky krraga ki createdBy automatic user Schema se link kr dega aur usme se id lega aur usko store kr dega
    },
  },
  { timestamps: true },
);

const Blog = model("blog", blogSchema);

module.exports = Blog;
