const express = require("express");
const router = express.Router();

const Trip = require("../database-models/trip-model");
const { findCityCoordinates, getDailyForecast } = require("../api-helpers/open-meteo-weather-api");
const { generatePackingList } = require("../api-helpers/packing-list-generator");

function showFormWithError(res, errorMessage, formValues) {
  res.render("home-page-with-trip-form", { errorMessage, formValues });
}

router.post("/", async (req, res) => {
  const { travelerName, city, startDate, endDate } = req.body;
  const formValues = { travelerName, city, startDate, endDate };

  // Basic checks before calling the API
  if (!travelerName || !city || !startDate || !endDate) {
    return showFormWithError(res, "Please fill in every field.", formValues);
  }
  if (endDate < startDate) {
    return showFormWithError(res, "End date must be on or after the start date.", formValues);
  }

  try {
    // 1. City name -> coordinates
    const location = await findCityCoordinates(city);
    if (!location) {
      return showFormWithError(res, `Couldn't find a city called "${city}".`, formValues);
    }

    // 2. Coordinates + dates -> daily forecast
    const forecast = await getDailyForecast(location.latitude, location.longitude, startDate, endDate);

    // 3. Forecast + dates -> packing list
    const packingList = generatePackingList(startDate, endDate, forecast);

    // 4. Save to MongoDB
    const newTrip = await Trip.create({
      travelerName,
      city: location.name,
      latitude: location.latitude,
      longitude: location.longitude,
      startDate,
      endDate,
      forecast,
      packingList,
    });

    // 5. Go to the new trip's page
    res.redirect(`/trips/${newTrip._id}`);
  } catch (error) {
    console.error(error);
    showFormWithError(res, "Something went wrong getting the weather. Please try again.", formValues);
  }
});

router.get("/", async (req, res) => {
  try {
    const travelerName = (req.query.travelerName || "").trim();
    const filter = travelerName ? { travelerName } : {};
    const trips = await Trip.find(filter).sort({ startDate: 1 }); // soonest trip first
    res.render("my-trips-list-page", { trips, travelerName });
  } catch (error) {
    console.error(error);
    res.status(500).render("error-page", { message: "Could not load your trips." });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) {
      return res.status(404).render("error-page", { message: "Trip not found." });
    }
    res.render("single-trip-details-page", { trip });
  } catch (error) {
    // findById throws if the id isn't a valid MongoDB id
    res.status(404).render("error-page", { message: "Trip not found." });
  }
});

router.post("/:id/delete", async (req, res) => {
  try {
    await Trip.findByIdAndDelete(req.params.id);
  } catch (error) {
    console.error(error);
  }
  res.redirect("/trips");
});

module.exports = router;