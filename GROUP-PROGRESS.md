# where we're at 

hey, quick update on the trip packing planner so you can jump in.

*important* -> Whoever sets up the MongoDB database, please send the connection string in the group chat. It can't go in the repo because it has the password in it (.gitignore automatically rejects it anyway but just letting everyone know).
*To use it* -> copy .env.example, rename the ".env.example" to just ".env", and paste the string after MONGO_CONNECTION_STRING=. The app reads it from there there is also a default port number which is set to 3000 so you dont have to modify that, so keep the same format. Never commit .env.

## done
- folder structure
- `server.js`: express setup, connects to mongo, plugs in the routes
- `routes/` has both route files (form, save trip, my trips, view trip, delete)
- `database-models/trip-model.js` is the mongoose schema
- `package.json`

## run it
```bash
git pull
cp .env.example .env   # paste the mongo connection string in here
npm install
npm run dev            # then open localhost:3000
```
don't push `.env` lol

## left to do (put your name next to one)
- [ ] mongo atlas db + connection string: ____
- [ ] `api-helpers/open-meteo-weather-api.js`: ____
- [ ] `api-helpers/packing-list-generator.js`: ____
- [x ] views (the ejs pages): Wil - Drafted (12 dec) (not completed)
- [x] `main-styles.css` (needs background-color, color, font-size, and a google font): Wil
- [ ] deploy on render: ____
- [ ] readme + youtube demo: ____
- [ ] submit by **dec 14** (zip it without node_modules)

## names you gotta match
the routes already call these, so keep the names exactly the same:

- `findCityCoordinates(city)` returns `{ name, latitude, longitude }`, or `null` if there's no match
- `getDailyForecast(latitude, longitude, startDate, endDate)` returns a list of `{ date, highTemp, lowTemp, chanceOfRain, description }`
- `generatePackingList(startDate, endDate, forecast)` returns a list of strings

views:
- `home-page-with-trip-form` gets `errorMessage` and `formValues`. the form posts to `/trips` with fields `travelerName`, `city`, `startDate`, `endDate`
- `my-trips-list-page` gets `trips` and `travelerName`. delete form posts to `/trips/ID/delete`
- `single-trip-details-page` gets `trip`
- `error-page` gets `message`

api docs: https://open-meteo.com/en/docs (no key needed)
