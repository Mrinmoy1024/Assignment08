import React from "react";
import useApp from "../Hooks/useApp"; 
import download from "../assets/icon-downloads.png";
import rating from "../assets/icon-ratings.png";
import { Link } from "react-router-dom";

const Application = () => {
  const [applications, loading, error] = useApp();
  const trendingApps = applications.slice(0, 8);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error loading data: {error.message}</p>;

  return (
    <div> 
  
      <div className="flex flex-col justify-center items-center">
        <h2 className="text-[48px] font-bold">Trending Apps</h2>
        <p className="text-[20px] text-gray-500">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>

    
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
        {trendingApps.map((app) => (
          <Link key={app.id} to={`/app/${app.id}`}>
            <div className="p-4 bg-white rounded-xl shadow hover:shadow-lg cursor-pointer transition">
              <div className="flex items-center justify-center">
                <img src={app.image} className="w-40 h-40 object-fill rounded-lg mb-3"/>
              </div>
              <h3 className="text-xl font-semibold text-center">{app.title}</h3>

              <div className="flex justify-between mt-2 text-gray-700">
                <div className="flex items-center gap-3 font-bold">
                  <img src={download} className="w-5 h-5" />
                  {app.downloads}
                </div>
                <div className="flex items-center gap-3 font-bold">
                  <img src={rating} className="w-5 h-5" />
                  {app.ratingAvg}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="flex justify-center">
        <Link to="/all-apps">
          <button className="p-3 rounded-2xl bg-gradient-to-r from-purple-500 to-purple-700 text-white font-semibold hover:from-purple-600 hover:to-purple-800 transition">
            Show All
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Application;
