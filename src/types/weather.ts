/*typy TypeScript dla pogody: jednostki temperatury, aktualna pogoda, 
warunki pogodowe i prognoza, ułatwiają bezpieczną pracę z API*/
export type TemperatureUnit = 'celsius' | 'fahrenheit' | 'kelvin';

export interface WeatherCondition {
  main: string;
  description: string;
  icon: string;
}

export interface WeatherData {
  id: number;
  name: string;
  dt: number;
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
  };
  weather: WeatherCondition[];
  wind: {
    speed: number;
  };
  clouds: {
    all: number;
  };
}

export interface ForecastItem {
  dt: number;
  main: {
    temp: number;
  };
  weather: WeatherCondition[];
  dt_txt: string;
}

export interface ForecastData {
  list: ForecastItem[];
  city: {
    name: string;
  };
}