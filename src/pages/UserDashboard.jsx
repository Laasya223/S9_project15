import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function UserDashboard() {
  const navigate = useNavigate();

 const cities = {
  // India
  Hyderabad: { lat: 17.3850, lon: 78.4867 },
  Delhi: { lat: 28.6139, lon: 77.2090 },
  Mumbai: { lat: 19.0760, lon: 72.8777 },
  Chennai: { lat: 13.0827, lon: 80.2707 },
  Bangalore: { lat: 12.9716, lon: 77.5946 },
  Kolkata: { lat: 22.5726, lon: 88.3639 },
  Pune: { lat: 18.5204, lon: 73.8567 },
  Jaipur: { lat: 26.9124, lon: 75.7873 },
  Ahmedabad: { lat: 23.0225, lon: 72.5714 },
  Visakhapatnam: { lat: 17.6868, lon: 83.2185 },
  Vijayawada: { lat: 16.5062, lon: 80.6480 },
  Tirupati: { lat: 13.6288, lon: 79.4192 },
  Kochi: { lat: 9.9312, lon: 76.2673 },
  Bhopal: { lat: 23.2599, lon: 77.4126 },
  Lucknow: { lat: 26.8467, lon: 80.9462 },

  // International
  NewYork: { lat: 40.7128, lon: -74.0060 },
  London: { lat: 51.5074, lon: -0.1278 },
  Dubai: { lat: 25.2048, lon: 55.2708 },
  Singapore: { lat: 1.3521, lon: 103.8198 },
  Tokyo: { lat: 35.6762, lon: 139.6503 },
  Sydney: { lat: -33.8688, lon: 151.2093 },
  Paris: { lat: 48.8566, lon: 2.3522 },
  Toronto: { lat: 43.6532, lon: -79.3832 }
};

  const [selectedCity, setSelectedCity] = useState("Hyderabad");
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    const { lat, lon } = cities[selectedCity];

    axios.get(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
    )
    .then(res => setWeather(res.data.current_weather))
    .catch(err => console.log(err));

  }, [selectedCity]);

  const logout = () => {
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <div className="container mt-5 text-center">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>User Dashboard</h2>
        <button className="btn btn-danger" onClick={logout}>Logout</button>
      </div>

      <div className="mb-4">
        <select 
          className="form-select w-50 mx-auto"
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
        >
          {Object.keys(cities).map(city => (
            <option key={city}>{city}</option>
          ))}
        </select>
      </div>

      {weather ? (
        <div className="card shadow p-4">
          <h4>Weather Report - {selectedCity}</h4>
          <p className="fs-5">Temperature: {weather.temperature}°C</p>
          <p className="fs-5">Wind Speed: {weather.windspeed} km/h</p>
        </div>
      ) : (
        <p>Loading weather...</p>
      )}
    </div>
  );
}

export default UserDashboard;