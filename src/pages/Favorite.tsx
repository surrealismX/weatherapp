/* lista ulubionych miast z Redux; jeśli pusta, pokazuje komunikat, inaczej wyświetla karty miast (CityCard) */
import { useSelector } from 'react-redux';
import { type RootState } from '../store/store';
import CityCard from '../components/CityCard';
import WeatherMap from '../components/WeatherMap';
import WeatherFeed from '../components/WeatherFeed';
import { HeartOff, Map, Bell } from 'lucide-react';
import { useState } from 'react';

type TabType = 'cities' | 'map' | 'feed';

export default function Favorites() {
  const favorites = useSelector((state: RootState) => state.favorites.list);
  const [activeTab, setActiveTab] = useState<TabType>('cities');

  if (favorites.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-slate-500 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <HeartOff size={64} className="mb-4 opacity-50" />
        <h2 className="text-xl font-medium">No favorite locations yet</h2>
        <p className="text-sm text-slate-600 mt-2">Add cities from search to see them here</p>
      </div>
    );
  }

  const tabs = [
    { id: 'cities' as TabType, label: 'Cities', icon: <HeartOff size={16} /> },
    { id: 'map' as TabType, label: 'Map', icon: <Map size={16} /> },
    { id: 'feed' as TabType, label: 'Events Feed', icon: <Bell size={16} /> },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h2 className="text-2xl font-bold text-white">
          Favorite Locations ({favorites.length})
        </h2>
        
        <div className="flex bg-slate-800 rounded-lg p-1 border border-slate-700">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-all ${
                activeTab === tab.id
                  ? 'bg-indigo-500 text-white shadow-lg'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'cities' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-in fade-in duration-300">
          {favorites.map((city) => (
            <CityCard key={city.id} data={city} />
          ))}
        </div>
      )}

      {activeTab === 'map' && (
        <div className="animate-in fade-in duration-300">
          <WeatherMap />
        </div>
      )}

      {activeTab === 'feed' && (
        <div className="animate-in fade-in duration-300">
          <WeatherFeed />
        </div>
      )}
    </div>
  );
}