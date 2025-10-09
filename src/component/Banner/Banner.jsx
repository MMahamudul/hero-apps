import React from 'react';
import hero from '../../assets/hero.png';
import { IoLogoAppleAppstore } from "react-icons/io5";
import { IoLogoGooglePlaystore } from "react-icons/io5";
import { Link, Links } from 'react-router';

const Banner = () => {
    return (
        <div className="bg-gray-50 pt-16 text-center">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 text-center ">
          We Build <br />{" "}
          <span className="text-purple-600">Productive</span>{" "}
          Apps
        </h1>

        <p className="mt-4 text-gray-500 max-w-3xl mx-auto text-center">
          At <span className="font-semibold text-gray-700">HERO.IO</span>, we craft innovative apps designed 
          to make everyday life simpler, smarter, and more exciting. 
          Our goal is to turn your ideas into digital experiences that truly make an impact.
        </p>

        
        <div className="mt-6 flex justify-center gap-4 flex-wrap">
          <Link to="https://play.google.com/store/games?device=windows&pli=1" className="btn btn-outline bg-white border border-gray-300 shadow-sm px-4 py-3 rounded-lg flex items-center gap-2 hover:bg-gray-100">
           <span className='text-2xl text-[#0BDF74]'><IoLogoGooglePlaystore /></span><span className='text-xl'>Google Play</span>
          </Link>

          <Link to="https://www.apple.com/fi/app-store/" className=" btn btn-outline bg-white border border-gray-300 shadow-sm px-4 py-3 rounded-lg flex items-center gap-2 hover:bg-gray-100">
             <span className='text-2xl text-[#00BFFC]'><IoLogoAppleAppstore /> </span><span className='text-xl'> App Store</span>
          </Link>
        </div>

       
        <div className="mt-12 flex justify-center">
          <img
            src={hero}
            alt="App preview"
            
          />
        </div>
      </div>
    </div>
    );
};

export default Banner;

