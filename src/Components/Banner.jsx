import React from 'react';

const Banner = () => {
    return (

        <section className="relative left-1/2 right-1/2 -mx-[50vw] w-screen bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-12">
          Trusted By Millions, Built For You
        </h2>

        <div className="grid grid-cols-3 gap-10">
          
          <div>
            <p className="text-[16px]  text-gray-200">
              Total Downloads
            </p>
            <h3 className="text-5xl font-extrabold my-2">29.6M</h3>
            <p className="text-[16px] text-gray-300">
              21% More Than Last Month
            </p>
          </div>

          
          <div>
            <p className="text-[16px] text-gray-200">
              Total Reviews
            </p>
            <h3 className="text-5xl font-extrabold my-2">906K</h3>
            <p className="text-[16px] text-gray-300">
              46% More Than Last Month
            </p>
          </div>

          
          <div>
            <p className="text-[16px]  text-gray-200">
              Active Apps
            </p>
            <h3 className="text-5xl font-extrabold my-2">132+</h3>
            <p className="text-[16px] text-gray-300">
              31 More Will Launch
            </p>
          </div>
        </div>
      </div>
    </section>
    );
};

export default Banner;