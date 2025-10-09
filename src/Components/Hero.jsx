import React from 'react';
import google from "../assets/google.png"
import storeapp from "../assets/storeapp.png"
import imghero from "../assets/hero.png"
const Hero = () => {
    return (
        
        <div className=''>
            <div className='flex flex-col items-center w-full'>
               <div className='text-[#001931] text-6xl font-bold'><p>We Build</p></div>

               <div className='text-[#001931] text-6xl font-bold'><p><span className='bg-gradient-to-r from-purple-500 to-purple-700 bg-clip-text text-transparent'>Productive</span> Apps</p></div>
               <div className='text-gray-500 mt-4'><p>At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. Our goal is to turn your ideas into digital experiences that truly make an impact.</p></div> 

            </div>
          
        
        <div className='flex justify-center mt-10 gap-5'>
            <div className='btn btn-outline '><img src={google}/><a href="https://play.google.com/store/games?device=windows&pli=1" target='_blank' >Google Play</a></div>
            <div className='btn btn-outline'><img src={storeapp} alt="" /><a href="https://www.apple.com/app-store/" target='_blank'>App Store</a></div>

        </div>


        <div className='flex justify-center'>
            <img className='mt-10' src={imghero} />
        </div>

        

     </div>
     
      


        
    );
};

export default Hero;