  /*strona główna z wyszukiwarką miasta; po wysłaniu formularza przechodzi do szczegółów pogody*/
  import React, { useState } from 'react';
  import { Search } from 'lucide-react';
  import { useNavigate } from 'react-router-dom';

  export default function Home() {
    const [query, setQuery] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e: React.FormEvent) => {
      e.preventDefault();
      if (query.trim()) navigate(`/details/${query}`);
    };

    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-8 animate-in fade-in duration-700">
        <div className="text-center space-y-4">
          <p className="text-slate-400 text-lg">Enter a city</p>
        </div>

        <div className="relative w-full max-w-xl">
          <div className="absolute inset-0 bg-indigo-500 blur-2xl opacity-20 rounded-full"></div>
          <form onSubmit={handleSearch} className="relative group flex shadow-2xl">
            
            <div className="relative flex-grow">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="City"
                className="w-full bg-slate-900 border border-slate-700 text-white placeholder-slate-500 rounded-l-2xl py-5 pl-14 pr-4 text-lg focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all group-hover:border-slate-600"
              />
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-hover:text-indigo-400 transition-colors" size={24} />
            </div>
            <button 
              type="submit"
              className="bg-indigo-600 text-white font-bold text-lg px-8 rounded-r-2xl hover:bg-indigo-500 transition-colors border border-indigo-600 hover:border-indigo-500 flex-shrink-0"
            >
              Search
            </button>
          </form>
        </div>
      </div>
    );
  }


