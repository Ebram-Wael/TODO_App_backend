const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const ToDo = require("./ToDo");
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    minlength: [3, "Username must be at least 3 characters long"],
    maxlength: [30, "Username must be at most 30 characters long"],
  },
  firstName: {
    type: String,
    required: true,
    minlength: [3, "First name must be at least 3 characters long"],
    maxlength: [15, "First name must be at most 15 characters long"],
  },
  lastName: {
    type: String,
    required: true,
    minlength: [3, "Last name must be at least 3 characters long"],
    maxlength: [15, "Last name must be at most 15 characters long"],
  },
  password: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user",
  },
  
}, { timestamps: true });

userSchema.pre("save", async function (next) {
  if (this.isModified("password")) {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  }
  next();
});

userSchema.pre("findByIdAndDelete", async function (next) {
  const userId = this.getQuery()["_id"];
  await ToDo.deleteMany({ user: userId });
  next();
})

module.exports = mongoose.model("User", userSchema);
