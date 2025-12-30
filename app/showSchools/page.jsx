"use client";
import { useEffect, useState } from "react";
import axios from "axios";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    axios.get("/api/schools")
      .then((res) => setSchools(res.data))
      .catch((err) => console.error("Failed to fetch schools:", err));
  }, []);

  return (
    <div className="py-10">
      <h1 className="text-3xl font-bold mb-10 text-center">Registered Schools</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {schools.map((school) => (
          <div key={school.id} className="bg-white rounded-xl shadow-md overflow-hidden border">
            <div className="h-48 bg-gray-200">
              <img 
                src={school.image.startsWith('http') ? school.image : `/schoolImages/${school.image}`} 
                alt={school.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5">
              <h3 className="font-bold text-lg">{school.name}</h3>
              <p className="text-gray-500 text-sm">{school.city}, {school.state}</p>
              <p className="text-gray-400 text-xs mt-2">{school.address}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}