"use client";
import { useEffect, useState } from "react";
import axios from "axios";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    axios.get("/api/schools").then((res) => setSchools(res.data));
  }, []);

  return (
    <div className="py-10">
      <h1 className="text-3xl font-bold mb-10 text-center">Our Partner Schools</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {schools.map((school) => (
          <div key={school.id} className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all overflow-hidden border">
            <div className="h-48 bg-gray-200 relative">
              {/* Assuming images are in /public/schoolImages/ */}
              <img 
                src={`/schoolImages/${school.image}`} 
                alt={school.name}
                className="w-full h-full object-cover"
                onError={(e) => { e.target.src = "https://via.placeholder.com/300"; }}
              />
            </div>
            <div className="p-5">
              <h3 className="font-bold text-lg text-gray-900 truncate">{school.name}</h3>
              <p className="text-gray-500 text-sm mt-1">{school.city}, {school.state}</p>
              <p className="text-gray-400 text-xs mt-2 italic truncate">{school.address}</p>
              <button className="w-full mt-4 border border-blue-600 text-blue-600 py-1 rounded hover:bg-blue-50 transition">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
      {schools.length === 0 && <p className="text-center text-gray-500">No schools found in database.</p>}
    </div>
  );
}