const { Schema, model } = require("mongoose");
const { createHmac, randomBytes } = require("crypto");

const userSchema = new Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    salt: {
      type: String,
    },
    password: {
      type: String,
      required: true,
    },
    profileUrl: {
      type: String,
      default: "images/default_image.png",
    },
    role: {
      type: String,
      enum: ["USER", "ADMIN"],
      default: "USER",
    },
  },
  { timestamps: true },
);
// we use  this schema as name User

userSchema.pre("save", function (next) {
  const user = this;

  if (!user.isModified("password")) {
    return;
  }

  // ky hoga ki jab bhi user ka password save hoga to usko hash krke save krna hoga taki security badh jaye
  const salt = randomBytes(16).toString();
  const hashedpassword = createHmac("sha256", salt)
    .update(user.password)
    .digest("hex");
  this.salt = salt;
  this.password = hashedpassword;

  next;
});

userSchema.static("matchPassword", async function (email, password) {
  const user = await this.findOne({ email });
  if (!user) {
    throw new Error("User not found");
  }
  const salt = user.salt;
  const hashedPassword = user.password;
  const userProvidedHashedPassword = createHmac("sha256", salt)
    .update(password)
    .digest("hex");
  if (userProvidedHashedPassword !== hashedPassword) {
    throw new Error("User not found");
  }
  return { ...user, password: undefined, salt: undefined }; // we are returning the user object without the password and salt
});
const User = model("User", userSchema);

module.exports = User;
