import React from 'react';
import useApps from '../../hooks/useApps';
import { Link } from 'react-router';
import AppsData from '../AppsData/AppsData';

const Applications = () => {
    const {apps} = useApps();
    return (
         <div>
            <h1 className='text-center mt-14 text-4xl font-bold'>Our All Applications</h1>
            <p className='text-center mb-12 mt-3 text-[#627382]'>Explore All Apps on the Market developed by us. We code for Millions</p>
                
                <div className='flex item-center justify-between'>
                    <h5>(32) Apps Found</h5>
                    <div>
                        <label className="input">
                        <input type="text" placeholder="Search App" />
                        </label>
                    </div>
                </div>
                <div 
                    className='grid lg:grid-cols-4 grid-cols-1 gap-4 my-6 w-6xl'>
                    {apps.map(data =><AppsData key={data.id}
                    data={data}></AppsData>)}
            
                </div>
        
                
        </div>
    );
};

export default Applications;