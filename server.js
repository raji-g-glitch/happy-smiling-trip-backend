const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const Booking = require("./models/Booking");
const Feedback = require("./models/Feedback");
const Contact = require("./models/Contact");

const app = express();

app.use(cors());
app.use(bodyParser.json());

mongoose.connect("mongodb://127.0.0.1:27017/happyTrip", {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

/* BOOKING */
app.post("/book", async (req, res) => {
  const booking = new Booking(req.body);
  await booking.save();
  res.json({ message: "Booking Successful 🎉" });
});

/* FEEDBACK */
app.post("/feedback", async (req, res) => {
  const feedback = new Feedback(req.body);
  await feedback.save();
  res.json({ message: "Feedback Submitted ❤️" });
});

/* CONTACT */
app.post("/contact", async (req, res) => {
  const contact = new Contact(req.body);
  await contact.save();
  res.json({ message: "Message Sent ✅" });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
