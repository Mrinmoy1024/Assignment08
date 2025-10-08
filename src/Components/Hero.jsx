import React from 'react';
import google from "../assets/google.png"
import storeapp from "../assets/storeapp.png"
import imghero from "../assets/hero.png"
const Hero = () => {
    return (
        
        <div>
            <div><h1 className=' text-[72px] font-bold text-[#001931]'>We Build<br/>
            <span className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent'>Productive</span> Apps</h1>
            <h4 className='text-shadow-gray-700'>At HERO.IO , we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.Our goal is to turn your ideas into digital experiences that truly make an impact.</h4>
        </div>
        
        <div className='flex justify-center mt-10 gap-5'>
            <div className='btn btn-outline'><img src={google}/>Google Play</div>
            <div className='btn btn-outline'><img src={storeapp} alt="" />App Store</div>

        </div>


        <div className='flex justify-center'>
            <img className='mt-10' src={imghero} />
        </div>

        

     </div>
     
      


        
    );
};

export default Hero;