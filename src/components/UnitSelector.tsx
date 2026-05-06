/*komponent React do wyboru jednostek temperatury (°C, °F, K), który przez Redux aktualizuje stan aplikacji*/
import { useDispatch, useSelector } from 'react-redux';
import { type RootState } from '../store/store'; 
import { setUnit } from '../store/unitsSlice'; 
import { type TemperatureUnit } from '../types/weather';

export default function UnitSelector() {
  const dispatch = useDispatch();
  const currentUnit = useSelector((state: RootState) => state.settings.unit);
  const units: TemperatureUnit[] = ['celsius', 'fahrenheit', 'kelvin'];

  return (
    <div className="flex bg-slate-800 rounded-lg p-1 border border-slate-700">
      {units.map((u) => (
        <button
          key={u}
          onClick={() => dispatch(setUnit(u))}
          className={`px-3 py-1 text-xs font-bold uppercase rounded-md transition-all ${
            currentUnit === u 
              ? 'bg-indigo-500 text-white shadow-lg' 
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          {u === 'celsius' ? '°C' : u === 'fahrenheit' ? '°F' : 'K'}
        </button>
      ))}
    </div>
  );
}