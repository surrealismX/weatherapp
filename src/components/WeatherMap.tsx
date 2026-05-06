/* Mapa pogodowa z Leaflet - pokazuje temperatury dla ulubionych miast */
import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { useSelector } from 'react-redux';
import L from 'leaflet';
import { type RootState } from '../store/store';
import { fetchWeatherByCoords } from '../api/api';
import type { WeatherData } from '../types/weather';
import { convertTemp } from '../utils/tempConverter';

// Fix dla ikon Leaflet w Vite
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

interface CityWeather {
  id: number;
  name: string;
  lat: number;
  lon: number;
  temp: number;
  condition: string;
  icon: string;
}

// Komponent do ustawiania widoku mapy
function SetViewOnCities({ cities }: { cities: CityWeather[] }) {
  const map = useMap();
  
  useEffect(() => {
    if (cities.length > 0) {
      const bounds = L.latLngBounds(cities.map(c => [c.lat, c.lon]));
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [cities, map]);
  
  return null;
}

export default function WeatherMap() {
  const favorites = useSelector((state: RootState) => state.favorites.list);
  const unit = useSelector((state: RootState) => state.settings.unit);
  const [cityWeather, setCityWeather] = useState<CityWeather[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCity, setSelectedCity] = useState<CityWeather | null>(null);

  useEffect(() => {
    async function fetchCitiesWeather() {
      setLoading(true);
      const citiesData: CityWeather[] = [];
      
      for (const city of favorites) {
        try {
          // Geolokalizacja miasta (używamy zapisanych danych lub fetch)
          const geoRes = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${city.name}&limit=1&appid=${import.meta.env.VITE_API_KEY}`);
          const geoData = await geoRes.json();
          
          if (geoData.length > 0) {
            const weather = await fetchWeatherByCoords(geoData[0].lat, geoData[0].lon, unit);
            citiesData.push({
              id: city.id,
              name: city.name,
              lat: geoData[0].lat,
              lon: geoData[0].lon,
              temp: weather.main.temp,
              condition: weather.weather[0].description,
              icon: weather.weather[0].icon,
            });
          }
        } catch (error) {
          console.error(`Error fetching weather for ${city.name}:`, error);
        }
      }
      
      setCityWeather(citiesData);
      setLoading(false);
    }
    
    if (favorites.length > 0) {
      fetchCitiesWeather();
    } else {
      setLoading(false);
    }
  }, [favorites, unit]);

  if (loading) {
    return (
      <div className="bg-slate-800/50 rounded-2xl p-8 text-center">
        <div className="animate-pulse text-slate-400">Loading map...</div>
      </div>
    );
  }

  if (favorites.length === 0) {
    return (
      <div className="bg-slate-800/50 rounded-2xl p-8 text-center">
        <p className="text-slate-400">Add some favorites to see them on the map!</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-700">
      <div className="p-4 border-b border-slate-700">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          📍 Weather Map
        </h3>
        <p className="text-sm text-slate-400">Click on markers to see weather details</p>
      </div>
      <MapContainer
        center={[20, 0]}
        zoom={2}
        style={{ height: '400px', width: '100%' }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />
        <SetViewOnCities cities={cityWeather} />
        {cityWeather.map((city) => (
          <Marker
            key={city.id}
            position={[city.lat, city.lon]}
            eventHandlers={{
              click: () => setSelectedCity(city),
            }}
          >
            <Popup>
              <div className="text-center min-w-[150px]">
                <h4 className="font-bold text-lg">{city.name}</h4>
                <img 
                  src={`https://openweathermap.org/img/wn/${city.icon}@2x.png`} 
                  alt={city.condition}
                  className="w-12 h-12 mx-auto"
                />
                <p className="text-2xl font-bold">{convertTemp(city.temp, unit)}</p>
                <p className="text-sm capitalize text-slate-600">{city.condition}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}