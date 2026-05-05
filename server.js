const express = require("express");
const mongoose = require("mongoose");
const shortid = require("shortid");
const Url = require("./models/Url");

const app = express();
app.use(express.json());

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/urlShortener")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const BASE_URL = "http://localhost:5000";

// Create short URL
app.post("/shorten", async (req, res) => {
  const { originalUrl } = req.body;

  const shortCode = shortid.generate();

  const newUrl = new Url({
    originalUrl,
    shortCode
  });

  await newUrl.save();

  res.json({
    shortUrl: `${BASE_URL}/${shortCode}`
  });
});

// Redirect
app.get("/:code", async (req, res) => {
  const url = await Url.findOne({ shortCode: req.params.code });

  if (url) {
    return res.redirect(url.originalUrl);
  } else {
    return res.send("URL not found");
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));