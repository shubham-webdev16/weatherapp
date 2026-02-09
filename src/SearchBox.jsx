import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";
import { useState } from "react";

export default function SearchBox({ updateInfo }) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);
    const API_URL = "https://api.openweathermap.org/geo/1.0/direct?";
    const API_KEY = import.meta.env.VITE_API_KEY;

    let getWeatherInfo = async () => {
        try{
        let response = await fetch(`${API_URL}q=${city}&appid=${API_KEY}`);
        let geoData = await response.json();

        if(geoData.length > 0) {
            let lat = geoData[0].lat;
            let lon = geoData[0].lon;

            const WEATHER_URL = "https://api.openweathermap.org/data/2.5/weather";
            let weatherResponse = await fetch(`${WEATHER_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
            let finalResult = await weatherResponse.json();
            let result = {
                city: city,
                temp: finalResult.main.temp,
                tempMin: finalResult.main.temp_min,
                tempMax: finalResult.main.temp_max,
                humidity: finalResult.main.humidity,
                feelsLike: finalResult.main.feels_like,
                weather: finalResult.weather[0].description,
            };
            return result;
           } else {
            throw new Error("No such  place exists");
         }
        } catch (err) {
            throw err;
        }
    };

    let handleChange = (evt) => {
        setCity(evt.target.value);
    };

    let handleSubmit = async (evt) => {
        try {
            evt.preventDefault();
            setError(false);
            console.log(city);
            setCity("");
            let newinfo = await getWeatherInfo();
            updateInfo(newinfo);
        } catch (err) {
            setError(true);
        }
    }
    return (
        <div className="SearchBox">
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="City Name" variant="outlined" required  value={city} onChange={handleChange}/>
                <br></br><br></br>
                <Button variant="contained" type="submit">Search</Button>
                {error && <p>No such place exists!</p>}
            </form>
        </div>
    );
}