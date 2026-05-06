/* Feed z nadchodzącymi wydarzeniami pogodowymi dla ulubionych miast */
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { type RootState } from '../store/store';
import { fetchHourlyForecast } from '../api/api';
import { convertTemp } from '../utils/tempConverter';
import { CloudRain, Wind, Sun, Cloud, Droplets, AlertTriangle, Thermometer } from 'lucide-react';

interface WeatherEvent {
  id: string;
  cityName: string;
  timestamp: number;
  time: string;
  temp: number;
  condition: string;
  description: string;
  icon: string;
  alerts?: string[];
}

export default function WeatherFeed() {
  const favorites = useSelector((state: RootState) => state.favorites.list);
  const unit = useSelector((state: RootState) => state.settings.unit);
  const [events, setEvents] = useState<WeatherEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFeedEvents() {
      setLoading(true);
      const allEvents: WeatherEvent[] = [];

      for (const city of favorites) {
        try {
          const forecast = await fetchHourlyForecast(city.name, unit);
          
          // Pobierz kolejne 8 prognoz (ok. 24 godziny)
          const upcomingForecasts = forecast.list.slice(0, 8);
          
          upcomingForecasts.forEach((item: any, index: number) => {
            const forecastTime = new Date(item.dt * 1000);
            const hours = forecastTime.getHours();
            const isNow = index === 0;
            
            // Określ typ wydarzenia na podstawie warunków
            let eventType = 'normal';
            let priority = 'normal';
            
            if (item.weather[0].main === 'Rain' || item.weather[0].main === 'Drizzle') {
              eventType = 'rain';
              priority = 'warning';
            } else if (item.weather[0].main === 'Thunderstorm') {
              eventType = 'storm';
              priority = 'danger';
            } else if (item.weather[0].main === 'Snow') {
              eventType = 'snow';
              priority = 'warning';
            } else if (item.main.temp > 30) {
              eventType = 'heat';
              priority = 'warning';
            } else if (item.main.temp < 0) {
              eventType = 'freeze';
              priority = 'warning';
            }
            
            allEvents.push({
              id: `${city.id}-${item.dt}`,
              cityName: city.name,
              timestamp: item.dt,
              time: isNow ? 'Now' : `${hours}:00`,
              temp: item.main.temp,
              condition: item.weather[0].main,
              description: item.weather[0].description,
              icon: item.weather[0].icon,
            });
          });
        } catch (error) {
          console.error(`Error fetching feed for ${city.name}:`, error);
        }
      }
      
      // Sortuj według czasu
      allEvents.sort((a, b) => a.timestamp - b.timestamp);
      setEvents(allEvents.slice(0, 12)); // Pokaż max 12 wydarzeń
      setLoading(false);
    }
    
    if (favorites.length > 0) {
      fetchFeedEvents();
      // Odświeżaj co 5 minut
      const interval = setInterval(fetchFeedEvents, 5 * 60 * 1000);
      return () => clearInterval(interval);
    } else {
      setLoading(false);
    }
  }, [favorites, unit]);

  const getEventIcon = (event: WeatherEvent) => {
    switch (event.condition.toLowerCase()) {
      case 'rain':
      case 'drizzle':
        return <CloudRain className="text-blue-400" size={20} />;
      case 'thunderstorm':
        return <AlertTriangle className="text-yellow-500" size={20} />;
      case 'snow':
        return <Cloud className="text-slate-300" size={20} />;
      case 'clear':
        return <Sun className="text-amber-400" size={20} />;
      default:
        return <Cloud className="text-slate-400" size={20} />;
    }
  };
  
  const getPriorityClass = (event: WeatherEvent) => {
    if (event.condition.toLowerCase() === 'thunderstorm') {
      return 'border-red-500/50 bg-red-500/10';
    }
    if (event.condition.toLowerCase() === 'rain' || event.condition.toLowerCase() === 'snow') {
      return 'border-amber-500/50 bg-amber-500/10';
    }
    return 'border-indigo-500/30 bg-indigo-500/5';
  };

  if (loading) {
    return (
      <div className="bg-slate-800/50 rounded-2xl p-6">
        <div className="animate-pulse space-y-3">
          <div className="h-4 bg-slate-700 rounded w-1/3"></div>
          <div className="space-y-2">
            <div className="h-12 bg-slate-700/50 rounded"></div>
            <div className="h-12 bg-slate-700/50 rounded"></div>
            <div className="h-12 bg-slate-700/50 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (favorites.length === 0) {
    return (
      <div className="bg-slate-800/50 rounded-2xl p-8 text-center">
        <p className="text-slate-400">Add favorites to see weather events feed!</p>
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div className="bg-slate-800/50 rounded-2xl p-8 text-center">
        <p className="text-slate-400">No upcoming weather events</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-800/50 rounded-2xl border border-slate-700 overflow-hidden">
      <div className="p-4 border-b border-slate-700 bg-slate-800/80">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <Droplets size={18} className="text-blue-400" />
            Weather Events Feed
          </h3>
          <span className="text-xs text-slate-400">Next 24 hours</span>
        </div>
        <p className="text-sm text-slate-400">Upcoming weather changes for your favorite cities</p>
      </div>
      
      <div className="divide-y divide-slate-700 max-h-[400px] overflow-y-auto">
        {events.map((event) => (
          <div 
            key={event.id}
            className={`p-4 hover:bg-slate-700/30 transition-colors border-l-4 ${getPriorityClass(event)}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {getEventIcon(event)}
                <div>
                  <div className="font-medium text-white flex items-center gap-2">
                    {event.cityName}
                    <span className="text-xs text-slate-400 font-normal">{event.time}</span>
                  </div>
                  <p className="text-sm text-slate-400 capitalize">{event.description}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1">
                  <Thermometer size={14} className="text-slate-400" />
                  <span className="text-lg font-bold text-white">
                    {convertTemp(event.temp, unit)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}