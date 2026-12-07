const mongoose = require("mongoose");

const dailyForecastSchema = new mongoose.Schema(
  {
    date: String, // "2026-12-20"
    highTemp: Number, // °F
    lowTemp: Number, // °F
    chanceOfRain: Number, // percent, 0 to 100
    description: String, // "Light rain"
  },
  { _id: false } // no separate id for each day
);

const tripSchema = new mongoose.Schema(
  {
    travelerName: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true }, // "Paris, France"
    latitude: Number,
    longitude: Number,
    startDate: { type: String, required: true }, // "YYYY-MM-DD"
    endDate: { type: String, required: true },
    forecast: [dailyForecastSchema],
    packingList: [String],
  },
  { timestamps: true } // adds createdAt and updatedAt
);

module.exports = mongoose.model("Trip", tripSchema);