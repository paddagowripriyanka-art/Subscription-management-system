const express = require("express");
const mongoose = require("mongoose");

const subscriptionRoutes = require("./routes/subscriptionRoutes");

const app = express();

app.use(express.json());

// Routes
app.use("/api/subscriptions", subscriptionRoutes);

// DB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/subscriptionDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});