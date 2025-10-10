import React from 'react';
import er from "../assets/error-404.png"
import { NavLink } from 'react-router';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
const ErrorPage = () => {
    return (
        <div>
            <Navbar />
        <div className='flex flex-col justify-center items-center m-5 p-5 gap-5'>
            
            <div><img src={er} /></div>
            

            <div><p className='text-4xl font-bold'>Oops, page not found!</p></div>
            <div><p className='text-gray-500'>The page you are looking for is not available.</p></div>
            <button className='btn w-50 rounded-2xl bg-gradient-to-r from-purple-500 to-purple-700 text-white font-semibold hover:from-purple-600 hover:to-purple-800 transition '><NavLink to="/">Go Back</NavLink></button>
            
        </div>
        <Footer />
        </div>
        
    );
};

export default ErrorPage;