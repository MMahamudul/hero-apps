import React from 'react';
import useApps from '../../hooks/useApps';
import { Link } from 'react-router';
import AppsData from '../AppsData/AppsData';

const Applications = () => {
    const {apps} = useApps();
    return (
         <div>
            <h1 className='text-center mt-14 text-4xl font-bold'>Trending Apps</h1>
            <p className='text-center mb-12 mt-3 text-[#627382]'>Explore All Trending Apps on the Market developed by us</p>
                <div 
                    className='grid lg:grid-cols-4 grid-cols-1 gap-4 my-6 w-6xl'>
                    {apps.map(data =><AppsData key={data.id}
                    data={data}></AppsData>)}
            
                </div>
                <div className='flex justify-center'>
                    <Link to ='/apps' className='btn btn-primary text-2xl  p-6 my-6 '>See All</Link>
                </div>
                
        </div>
    );
};

export default Applications;