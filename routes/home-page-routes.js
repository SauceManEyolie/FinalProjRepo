const express = require("express");
const router = express.Router();

// GET /  -> empty form
router.get("/", (req, res) => {
  res.render("home-page-with-trip-form", {
    errorMessage: null, // text to show above the form, or null
    formValues: {}, // previously typed values, so the form can be refilled
  });
});

module.exports = router;
