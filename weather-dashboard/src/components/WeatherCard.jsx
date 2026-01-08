function WeatherCard({ weather }) {
  const {
    name,
    main: { temp, humidity },
    wind: { speed },
    weather: weatherInfo,
  } = weather;

  const icon = weatherInfo[0].icon;
  const description = weatherInfo[0].description;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md mt-6">
      <h2 className="text-2xl font-bold mb-1">{name}</h2>
      <p className="text-gray-500 capitalize mb-4">{description}</p>

      <div className="flex items-center gap-4">
        <img
          src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
          alt="weather icon"
        />

        <div>
          <p className="text-4xl font-bold">{Math.round(temp)}°C</p>
          <p className="text-sm text-gray-600">
            Humidity: {humidity}%
          </p>
          <p className="text-sm text-gray-600">
            Wind: {speed} km/h
          </p>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
