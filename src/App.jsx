import { useState, useEffect } from 'react';
import axios, { all } from 'axios';

function App() {
  const [weatherList, setWeatherList] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const API_KEY = "40a1ccd86febb1385442732e97f7d9bd";

  const fetchWeather = async () => {
    const cities = ["Seoul", "Suwon", "Incheon", "Busan", "Jeju", "Daegu", "Daejeon", "Gwangju"];
    const promises = cities.map(city => axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&lang=kr&units=metric`));
    
    try {
      const res = await Promise.all(promises);
      const allData = res.map(res => res.data);
      setWeatherList(allData);
    } catch (err) {
      console.error("에러 발생!", err);
    }
  };

  return (
    <div className="p-10 text-center">
      <input type="text" placeholder='도시 이름을 영어로 검색 (ex: Seoul)' onChange={(e) => setSearchTerm(e.target.value)} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
        {weatherList && weatherList.filter(city => city.name.toLowerCase().includes(searchTerm.toLowerCase())).map((city) => (
        <div key={city.id} className="border p-6 rounded-lg shadow-lg bg-white">
          <h2 className="text-2xl font-bold">{city.name}</h2>
          <img 
          src={`http://openweathermap.org/img/wn/${city.weather[0].icon}@2x.png`} 
          alt="날씨 아이콘"
          className="mx-auto"
          />
          <p className="text-xl">{city.main.temp}°C</p>
          <p className="text-gray-500">{city.weather[0].description}</p>
        </div> ))}
      </div>
      <button 
        onClick={fetchWeather}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        날씨 가져오기
      </button>
    </div>
  );
}

export default App;