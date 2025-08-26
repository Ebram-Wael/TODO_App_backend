const mongoose = require("mongoose");

const ToDoSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true, minlength: 3, maxlength: 50 },
  status: {
    type: String,
    enum: ["pending", "in-progress", "done"],
    default: "pending",
  },
  
}, { timestamps: true });

module.exports = mongoose.model("ToDo", ToDoSchema);
