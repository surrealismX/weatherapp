/*komponent React z nawigacją, wyborem jednostek temperatury i <Outlet /> dla stron*/
import { NavLink, Outlet } from 'react-router-dom';
import { Search, Heart } from 'lucide-react';
import UnitSelector from './UnitSelector';

export default function Layout() {
  const linkClass = ({isActive}: {isActive: boolean}) => 
    `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
      isActive ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'text-slate-400 hover:text-white hover:bg-slate-800'
    }`;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500/30">
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex justify-center">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <NavLink to="/" className={linkClass}>
                <Search size={16} /> Search
              </NavLink>
              <NavLink to="/favorites" className={linkClass}>
                <Heart size={16} /> Favorites
              </NavLink>
            </div>
            <UnitSelector />
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}