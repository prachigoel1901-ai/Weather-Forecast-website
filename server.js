const express = require("express");
const app = express();
//cors give permission for from server 5500 to call port 3000
const cors = require("cors");
const mongodb = require("mongoose");
app.use(cors());
const API_KEY="0051b6de2bf485035a6129a7f18f232b";
const PORT = 3000;
//schema
const weatherSchema = new mongodb.Schema({
    city: String,
    temperature: Number,
    weather: String,
    date: String,
    time: String
});
const WeatherHistory = mongodb.model("weatherhistory", weatherSchema);
// connecting with mongodb database
mongodb.connect("mongodb://127.0.0.1:27017/weatherdb")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));
app.get("/weather", async(req,res)=>{
    let city=req.query.city;
    let save = req.query.save;
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    let response= await fetch(url);
    let data=await response.json();
    const weather = new WeatherHistory({
    city: data.name,
    temperature: data.main.temp,
    weather: data.weather[0].description,
    date: new Date().toLocaleDateString(),
    time: new Date().toLocaleTimeString()
   });
    if(save==="true"){
    await weather.save();
    }
    res.json(data);


})
app.get("/forecast",async(req,res)=>{
    let city=req.query.city;
    let url=`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}`;
    let response=await fetch(url);
    let data=await response.json();
    res.json(data)



})
//.find for all the values .sort id :-1 so that new searches are found and limit 20 means not more than 20
app.get("/history",async(req,res)=>{
    let data = await WeatherHistory.find().sort({ _id: -1 })
                                   .limit(20);;
    res.json(data)
})
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});