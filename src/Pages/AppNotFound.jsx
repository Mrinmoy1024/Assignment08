import React from "react";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import errImg from "../assets/App-Error.png";
import { NavLink } from "react-router";

const AppNotFound = () => {
  return (
    <div>
      
      <div className="flex flex-col items-center justify-center min-h-screen text-center px-4">
        <img src={errImg} className="w-72 h-auto mb-6" />
        <h1 className="text-3xl font-bold mb-2 text-gray-800">OOPS!! APP NOT FOUND</h1>
        <p className="text-gray-600 mb-6">The App you are requesting is not found on our system. please try another apps</p>

<button onClick={() => window.location.reload()} className="btn w-48 py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-purple-700 text-white font-semibold hover:from-purple-600 hover:to-purple-800 transition">Go Back</button>
          Go Back
        </NavLink>
      </div>
    
    </div>
  );
};

export default AppNotFound;
