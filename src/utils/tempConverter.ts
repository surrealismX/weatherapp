/*funkcja konwertująca temperaturę na °C, °F lub K i zwracająca wynik jako tekst*/
import { type TemperatureUnit } from '../types/weather';

export const convertTemp = (temp: number, unit: TemperatureUnit): string => {
  if (unit === 'celsius') return `${Math.round(temp)}°`;
  if (unit === 'fahrenheit') return `${Math.round((temp * 9/5) + 32)}°`;
  return `${Math.round(temp + 273.15)}K`;
};