const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const userRoutes = require("./Routes/user.route");
const todoRoutes = require("./Routes/todo.route");

const app = express();

app.use(
  cors({
    origin: "*",
    methods: "*",
  })
);

app.use(express.json());

app.use("/users", userRoutes);
app.use("/todos", todoRoutes);

app.use("/", function (req, res) {
  res.status(404).json({ message: `this ${req.url} in not found` });
});

mongoose
  .connect("mongodb://127.0.0.1:27017/schoolTwo")
  .then(() => {
    console.log( "Connected to MongoDB" );
  })
  .catch((error) => {
    console.log(error);
  });
const PORT = 8080;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
