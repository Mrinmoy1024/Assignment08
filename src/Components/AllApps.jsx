import React, { useState } from "react";
import useApp from "../Hooks/useApp";
import download from "../assets/icon-downloads.png";
import rating from "../assets/icon-ratings.png";

const AllApps = () => {
  const [applications, loading, error] = useApp();
  const [searchTerm, setSearchTerm] = useState("");

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  
  const filteredApps = applications.filter(
    (app) =>
      app.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.companyName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6">
      <h2 className="text-4xl font-bold text-center mb-3">Our All Applications</h2>
      <h4 className="text-xl text-center text-gray-500 mb-6">
        Explore All Apps on the Market developed by us. We code for Millions
      </h4>

    
      <div className="flex justify-between items-center mb-6">
         <p className="text-gray-600 font-medium">
          {filteredApps.length} apps found
        </p>
        <div className="flex items-center gap-2">
          <label htmlFor="search" className="font-semibold text-gray-700">
            Search Apps:
          </label>
          <input
            id="search"
            type="text"
            placeholder="Type app name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
        </div>

        
       
      </div>

      
      <div className="grid grid-cols-4 gap-6">
        {filteredApps.map((app) => (
          <div
            key={app.id}
            className="p-4 bg-white rounded-xl shadow hover:shadow-lg transition"
          >
            <div className="flex items-center justify-center">
              <img
                src={app.image}
                alt={app.title}
                className="w-32 h-32 object-contain mb-3"
              />
            </div>
            <h3 className="text-lg font-semibold text-center">{app.title}</h3>
            <div className="flex justify-between mt-2 text-gray-700">
              <div className="flex items-center gap-2 font-bold">
                <img src={download} className="w-5 h-5" />
                {app.downloads.toLocaleString()}
              </div>
              <div className="flex items-center gap-2 font-bold">
                <img src={rating} className="w-5 h-5" />
                {app.ratingAvg}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllApps;
