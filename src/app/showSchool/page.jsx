"use client";
import { useEffect, useState } from "react";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    fetch("/api/schools")
      .then((res) => res.json())
      .then((data) => setSchools(data));
  }, []);

  return (
  <div className="p-8 bg-gradient-to-br from-blue-50 to-purple-50 min-h-screen">
    <h1 className="text-3xl font-extrabold mb-8 text-center text-indigo-700">
      Schools Directory
    </h1>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
      {schools.map((school) => (
        <div
          key={school.id}
          className="bg-white border rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-2"
        >
          <img
            src={school.image}
            alt={school.name}
            className="w-full h-48 object-cover rounded-t-2xl"
          />
          <div className="p-5">
            <h2 className="font-bold text-xl text-gray-800 mb-2">
              {school.name}
            </h2>
            <p className="text-gray-600 text-sm mb-1">
              📍 {school.address}
            </p>
            <p className="text-gray-600 text-sm">
              🏙️ {school.city}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

}
