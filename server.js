require("dotenv").config();

const express = require("express");
const app = express();

const cors = require("cors");
const mongodb = require("mongoose");

app.use(cors());

const API_KEY = process.env.API_KEY;
const PORT = process.env.PORT || 3000;

// Schema
const weatherSchema = new mongodb.Schema({
    city: String,
    temperature: Number,
    weather: String,
    date: String,
    time: String
});

const WeatherHistory = mongodb.model("weatherhistory", weatherSchema);

// Connect to MongoDB Atlas
mongodb.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

// Current Weather API
app.get("/weather", async (req, res) => {
    try {
        let city = req.query.city;
        let save = req.query.save;

        let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

        let response = await fetch(url);
        let data = await response.json();

        if (save === "true") {
            const weather = new WeatherHistory({
                city: data.name,
                temperature: data.main.temp,
                weather: data.weather[0].description,
                date: new Date().toLocaleDateString(),
                time: new Date().toLocaleTimeString()
            });

            await weather.save();
        }

        res.json(data);

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Server Error" });
    }
});

// 5-Day Forecast API
app.get("/forecast", async (req, res) => {
    try {
        let city = req.query.city;

        let url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}`;

        let response = await fetch(url);
        let data = await response.json();

        res.json(data);

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Server Error" });
    }
});

// Search History
app.get("/history", async (req, res) => {
    try {
        let data = await WeatherHistory.find()
            .sort({ _id: -1 })
            .limit(20);

        res.json(data);

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Server Error" });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});