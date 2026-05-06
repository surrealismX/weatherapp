/* pobiera aktualną pogodę i prognozę z OpenWeatherMap, przelicza temperaturę i zwraca dane w JSON */
const API_BASE_URL = "https://api.openweathermap.org/data/2.5";
const API_KEY = import.meta.env.VITE_API_KEY;

const mapUnitToAPI = (unit: string): string => {
    if (unit === 'fahrenheit') return 'imperial';
    if (unit === 'celsius') return 'metric';
    return ''; 
};

export async function fetchWeather(city: string, unit: string) {
    console.log(API_KEY)
    const apiUnit = mapUnitToAPI(unit);
    const unitQuery = apiUnit ? `&units=${apiUnit}` : '';

    const res = await fetch(`${API_BASE_URL}/weather?q=${city}&appid=${API_KEY}${unitQuery}`);

    if (!res.ok) {
        throw new Error(`City not found`);
    }
    return res.json();
}

export async function fetchForecast(city: string, unit: string) {
    const apiUnit = mapUnitToAPI(unit);
    const unitQuery = apiUnit ? `&units=${apiUnit}` : '';

    const res = await fetch(`${API_BASE_URL}/forecast?q=${city}&appid=${API_KEY}${unitQuery}`);

    if (!res.ok) {
        throw new Error(`Failed to fetch forecast`);
    }
    return res.json();
}

// ========== NOWE FUNKCJE DLA MAPY I FEEDU ==========

// Pobieranie pogody dla wielu miast (dla mapy i feedu)
export async function fetchWeatherByCoords(lat: number, lon: number, unit: string) {
    const apiUnit = mapUnitToAPI(unit);
    const unitQuery = apiUnit ? `&units=${apiUnit}` : '';

    const res = await fetch(`${API_BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}${unitQuery}`);

    if (!res.ok) {
        throw new Error(`Failed to fetch weather for coordinates`);
    }
    return res.json();
}

// Pobieranie prognozy dla współrzędnych (dla szczegółów na mapie)
export async function fetchForecastByCoords(lat: number, lon: number, unit: string) {
    const apiUnit = mapUnitToAPI(unit);
    const unitQuery = apiUnit ? `&units=${apiUnit}` : '';

    const res = await fetch(`${API_BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}${unitQuery}`);

    if (!res.ok) {
        throw new Error(`Failed to fetch forecast for coordinates`);
    }
    return res.json();
}

// Pobieranie alertów pogodowych (dla feedu wydarzeń)
export async function fetchWeatherAlerts(lat: number, lon: number) {
    const res = await fetch(`${API_BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}`);

    if (!res.ok) {
        throw new Error(`Failed to fetch alerts`);
    }
    const data = await res.json();
    return data.alerts || [];
}

// Pobieranie prognozy godzinowej (dla feedu wydarzeń)
export async function fetchHourlyForecast(city: string, unit: string) {
    const apiUnit = mapUnitToAPI(unit);
    const unitQuery = apiUnit ? `&units=${apiUnit}` : '';

    const res = await fetch(`${API_BASE_URL}/forecast?q=${city}&appid=${API_KEY}${unitQuery}&cnt=8`);

    if (!res.ok) {
        throw new Error(`Failed to fetch hourly forecast`);
    }
    return res.json();
}