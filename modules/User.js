const mongoose = require("mongoose");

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
     type: String, required: true 
    },
  email: {
     type: String, required: true, unique: true 
    },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("User", userSchema);
