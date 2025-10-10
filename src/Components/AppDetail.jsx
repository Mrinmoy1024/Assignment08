import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import useApp from "../Hooks/useApp";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AppDetail = () => {
  const { id } = useParams();
  const [applications, loading, error] = useApp();
  const [installed, setInstalled] = useState(false);
  const [app, setApp] = useState(null);

  useEffect(() => {
    if (!loading && applications.length) {
      const foundApp = applications.find((a) => a.id === parseInt(id));
      setApp(foundApp || null);
    }
  }, [applications, loading, id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!app) return <p>App not found!</p>;

  const handleInstall = () => {
    setInstalled(true);
    const installedApps = JSON.parse(localStorage.getItem("installedApps") || "[]");
    if (!installedApps.includes(app.id)) {
      installedApps.push(app.id);
      localStorage.setItem("installedApps", JSON.stringify(installedApps));
    }
    toast.success(`${app.title} installed successfully!`, {
      position: "top-right",
      autoClose: 3000,
    });
  };

  return (
    <div className="p-6 flex flex-col md:flex-row gap-6">
      <div className="flex-shrink-0">
        <img src={app.image} className="w-48 h-48 object-cover rounded-lg" />
      </div>
      <div className="flex-1 flex flex-col gap-4">
        <h1 className="text-3xl font-bold">{app.title}</h1>
        <p className="text-gray-600">{app.description}</p>
        <div className="flex flex-wrap gap-4 mt-2 text-gray-700">
          <p><strong>Rating:</strong> {app.ratingAvg}</p>
          <p><strong>Downloads:</strong> {app.downloads}</p>
          <p><strong>Reviews:</strong> {app.reviews.toLocaleString()}</p>
        </div>
        <button
          disabled={installed}
          onClick={handleInstall}
          className={`px-6 py-3 mt-4 rounded-xl font-semibold text-white transition ${
            installed ? "bg-gray-400 cursor-not-allowed" : "bg-green-500 hover:bg-green-600"
          }`}
        >
          {installed ? "Installed" : "Install"}
        </button>
        <div className="mt-6 w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={app.ratings}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default AppDetail;
