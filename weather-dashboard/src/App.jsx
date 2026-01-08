import { useState } from "react";

export default function App() {
  const [city, setCity] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl text-white">
        
        {/* App Title */}
        <h1 className="text-3xl font-bold text-center mb-6">
          Weather Dashboard 🌦️
        </h1>

        {/* Search Bar */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="flex-1 px-4 py-2 rounded-lg text-gray-900 outline-none focus:ring-2 focus:ring-blue-300"
          />
          <button
            className="bg-blue-500 hover:bg-blue-600 transition px-4 py-2 rounded-lg font-semibold"
          >
            Search
          </button>
        </div>

        {/* Placeholder Weather Card */}
        <div className="mt-6 bg-white/10 rounded-xl p-4 text-center">
          <p className="text-lg font-semibold">City Name</p>
          <p className="text-4xl font-bold mt-2">--°C</p>
          <p className="mt-2">Humidity: --%</p>
          <p>Wind: -- km/h</p>
        </div>

      </div>
    </div>
  );
}
