Aplikacja pogodowa z wykorzystaniem API

Członkowie zespołu: 

Oleh Parkhomenko – 54016 

Alina Razumova – 54003

Oleksandra Hrybovska – 48739

Uladzislau Syrevich – 54529

1. Wstęp

Celem projektu było stworzenie aplikacji webowej do sprawdzania pogody dla wybranych miast. 

Aplikacja korzysta z zewnętrznego API i pozwala użytkownikowi w prosty sposób sprawdzić aktualne warunki pogodowe oraz prognozy na kolejne dni.

Projekt miał też na celu przećwiczenie pracy z nowoczesnymi technologiami frontendowymi oraz pracy zespołowej.

2. Wykorzystane technologie

W projekcie użyliśmy kilku popularnych narzędzi i bibliotek:

Vite – do szybkiego uruchamiania aplikacji i budowania projektu

React 18 – do tworzenia interfejsu użytkownika w formie komponentów

TypeScript – do typowania kodu i zmniejszenia liczby błędów

Redux Toolkit – do zarządzania stanem aplikacji (np. ulubione miasta, ustawienia)

React Router v6 – do nawigacji między stronami (Home, Favorites, Details)

Tailwind CSS – do stylowania aplikacji (ciemny motyw, responsywność)

Leaflet + React-Leaflet – do wyświetlania mapy z zaznaczonymi miastami

Lucide React – do ikon

OpenWeatherMap API – do pobierania danych pogodowych

Dodatkowo:

localStorage – do zapisywania ulubionych miast i ustawień

.env – do przechowywania klucza API 

3. Założenia projektu

Założenia podstawowe:

Aplikacja pobiera i wyświetla aktualną pogodę z API

Użytkownik może wyszukiwania, filtrowania, zmiany prezencji danych

Możliwość dodawania miast do ulubionych i zapisywania ustawień dla użytkownika

Założenia dodatkowe:

Mapa pogodowa

Feed z nadchodzącymi wydarzeniami pogodowymi dla ulubionych miast

4. Opis działania

Po uruchomieniu aplikacji użytkownik może wpisać nazwę miasta, a następnie aplikacja pobiera dane z API i wyświetla je na ekranie. 
Można zobaczyć aktualną temperaturę, warunki pogodowe oraz prognozę na kilka dni.

Użytkownik ma też możliwość:

dodania miasta do ulubionych

przejścia do szczegółów pogody

zmiany jednostek (np. °C / °F)

Dane o ulubionych miastach są zapisywane w localStorage, dzięki czemu nie znikają po odświeżeniu strony.

5. Interfejs użytkownika

Interfejs jest prosty i czytelny. 
Zastosowaliśmy ciemny motyw oraz responsywność, dzięki czemu aplikacja działa zarówno na komputerze, jak i na telefonie.
Dzięki Tailwind CSS stylowanie było szybkie i wygodne.

6. Podsumowanie
    
Udało się zrealizować wszystkie założenia projektu.
Aplikacja działa poprawnie i umożliwia wygodne sprawdzanie pogody.

Projekt pozwolił nam nauczyć się pracy z Reactem, Reduxem oraz integracji z API. Dodatkowo zdobyliśmy doświadczenie w pracy zespołowej.
