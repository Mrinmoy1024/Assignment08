import React, { useState, useEffect } from "react";
import useApp from "../Hooks/useApp";
import download from "../assets/icon-downloads.png";
import rating from "../assets/icon-ratings.png";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Installation = () => {
  const [applications, loading, error] = useApp();
  const [installedApps, setInstalledApps] = useState([]);
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    const installedIds = JSON.parse(localStorage.getItem("installedApps")) || [];
    setInstalledApps(installedIds);
  }, [applications]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  let appsToShow = applications.filter((app) => installedApps.includes(app.id));

  appsToShow = appsToShow.sort((a, b) =>
    sortOrder === "asc" ? a.size - b.size : b.size - a.size
  );

  const handleSortChange = (e) => setSortOrder(e.target.value);

  const handleUninstall = (id) => {
    const updatedInstalled = installedApps.filter((appId) => appId !== id);
    localStorage.setItem("installedApps", JSON.stringify(updatedInstalled));
    setInstalledApps(updatedInstalled);
    toast.success("App uninstalled successfully!", { position: "top-right", autoClose: 2000 });
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
        <h2 className="text-3xl font-bold">Installed Apps</h2>
        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="font-semibold text-gray-700">
            Sort by Size:
          </label>
          <select id="sort" value={sortOrder} onChange={handleSortChange} className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none">
            <option value="asc">Low to High</option>
            <option value="desc">High to Low</option>
          </select>
        </div>
      </div>

      {appsToShow.length === 0 && <p>No apps installed yet.</p>}

      <div className="flex flex-col gap-6">
        {appsToShow.map((app) => (
          <div key={app.id} className="flex items-center bg-white rounded-xl shadow p-4 hover:shadow-lg transition">
            <img src={app.image} className="w-32 h-32 object-contain mr-6" />
            <div className="flex-1">
              <h3 className="text-lg font-semibold">{app.title}</h3>
              <p className="text-gray-600 mt-1">{app.description}</p>
              <div className="flex gap-4 mt-2 text-gray-700">
                <div className="flex items-center gap-2 font-bold">
                  <img src={download} className="w-5 h-5" />
                  {app.downloads.toLocaleString()}
                </div>
                <div className="flex items-center gap-2 font-bold">
                  <img src={rating} className="w-5 h-5" />
                  {app.ratingAvg}
                </div>
                <p className="text-gray-600 font-medium">Size: {app.size} MB</p>
              </div>
              <button onClick={() => handleUninstall(app.id)} className="mt-3 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition" > Uninstall </button>
            </div>
          </div>
        ))}
      </div>

      <ToastContainer />
    </div>
  );
};

export default Installation;
