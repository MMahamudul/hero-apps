import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router';
import useApps from '../../hooks/useApps';
import { PiDownloadSimpleBold } from "react-icons/pi";
import { MdOutlineStarPurple500, MdRateReview } from "react-icons/md";
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import Swal from 'sweetalert2';

const AppDetails = () => {
  const { id } = useParams();
  const { apps, load} = useApps();

  const filteredItem = apps.find(app => String(app.id) === id);

  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    const installedList = JSON.parse(localStorage.getItem('appList')) || [];
    const isAlreadyInstalled = installedList.some(el => el.id === filteredItem?.id);
    setIsInstalled(isAlreadyInstalled);
  }, [filteredItem]);

  

 
  if (!filteredItem) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-5xl font-bold text-red-500 mb-4">No Application Found</h1>
        <p className="text-gray-600 mb-6">The application you are looking for does not exist.</p>
        <Link
          to="/apps"
          className="btn btn-primary px-6 py-3 text-white rounded-lg"
        >
          Back to Apps
        </Link>
      </div>
    );
  }

  const { image, title, companyName, description, size, reviews, ratingAvg, downloads, ratings } = filteredItem;

  const handleAddToInstallation = () => {
    const installedList = JSON.parse(localStorage.getItem('appList')) || [];
    if (installedList.some(el => el.id === filteredItem.id)) {
      setIsInstalled(true);
      return;
    }
    const updatedList = [...installedList, filteredItem];
    localStorage.setItem('appList', JSON.stringify(updatedList));
    setIsInstalled(true);
    Swal.fire({
      title: "Installed Successfully",
      icon: "success",
      draggable: true
    });
  };
if(load) return <div >
    <span className="loading loading-bars loading-xs"></span>
<span className="loading loading-bars loading-sm"></span>
<span className="loading loading-bars loading-md"></span>
<span className="loading loading-bars loading-lg"></span>
<span className="loading loading-bars loading-xl"></span>
    </div>
  return (
    <div>
    
      <div className='flex flex-1 gap-10 mt-15 border-b-2 pb-4 border-gray-300'>
        <div>
          <img src={image} className='w-[350px] h-[350px]' alt="app" />
        </div>

        <div>
          <div>
<h1 className='text-5xl font-bold mb-5'>{title}</h1>
          <p className='text-sm'>
            Developed by{" "}
            <span className='bg-gradient-to-r from-[#6f42c1] to-[#8a63d2] bg-clip-text text-transparent'>
              {companyName}
            </span>
          </p>
          </div>
          

          <div className='flex gap-8 mt-15'>
            <div className='flex flex-col justify-center items-center'>
              <span className='text-3xl text-[#54CF68]'><PiDownloadSimpleBold /></span>
              <span className='text-sm'>Downloads</span>
              <span className='text-3xl font-bold'>{downloads}M</span>
            </div>
            <div className='flex flex-col justify-center items-center'>
              <span className='text-3xl text-[#FF8811]'><MdOutlineStarPurple500 /></span>
              <span className='text-sm'>Average Rating</span>
              <span className='text-3xl font-bold'>{ratingAvg}</span>
            </div>
            <div className='flex flex-col justify-center items-center'>
              <span className='text-3xl text-[#9F62F2]'><MdRateReview /></span>
              <span className='text-sm'>Total Reviews</span>
              <span className='text-3xl font-bold'>{reviews}</span>
            </div>
          </div>

          <button
            onClick={handleAddToInstallation}
            disabled={isInstalled}
            className={`btn mt-10 text-white text-lg px-4 ${
              isInstalled ? 'btn-disabled bg-gray-200 border-gray-400 cursor-not-allowed' : 'btn-success'
            }`}
          >
            {isInstalled ? 'Installed' : <>Install Now <span>({size} MB)</span></>}
          </button>
        </div>
      </div>

      
      <div>
        <h1 className='my-3 text-lg font-semibold'>Description</h1>
        <p className='my-3 text-justify text-[#627382]'>{description}</p>
      </div>

      
      <div className='space-y-6 border-2 p-2 my-2'>
        <h3 className='my-3 text-lg font-semibold'>Ratings</h3>
        <div className='bg-base-100 rounded-xl h-80 p-1'>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart layout="vertical" data={ratings} margin={{ top: 20, right: 30, left: 50, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" domain={[0, 12000]} />
              <YAxis type="category" dataKey="name" />
              <Tooltip />
              <Bar dataKey="count" fill="#FF8C00" barSize={30} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AppDetails;
