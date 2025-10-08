import React from 'react';
import useApps from '../../hooks/useApps';
import { Link } from 'react-router';
import AppsData from '../AppsData/AppsData';
import { useState } from 'react';

const Applications = () => {
    const {apps} = useApps();
    const [search, setSearch] =useState('');
    const shapedInput = search.trim().toLocaleLowerCase();
    const filteredApps = shapedInput ? apps.filter((app)=>app.title.toLocaleLowerCase().includes(shapedInput))
    : apps;
    return (
         <div>
            <h1 className='text-center mt-14 text-4xl font-bold'>Our All Applications</h1>
            <p className='text-center mb-12 mt-3 text-[#627382]'>Explore All Apps on the Market developed by us. We code for Millions</p>
                
                <div className='flex items-center justify-between'>
                    <h2 className='text-xl font-bold'>({filteredApps.length}) Apps Found</h2>
                    
                    <div>
                        <label className="input">
                        <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <g
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                strokeWidth="2.5"
                                fill="none"
                                stroke="currentColor"
                                >
                                    <circle cx="11" cy="11" r="8"></circle>
                                    <path d="m21 21-4.3-4.3"></path>
                                    </g>
                                </svg>
                                <input type="search" value={search} onChange={(e)=>setSearch(e.target.value)} required placeholder="Search Apps" />
                    </label>
                    </div>
                </div>
                <div 
                    className='grid lg:grid-cols-4 grid-cols-1 gap-4 my-6 w-6xl'>
                    {filteredApps.map(data =><AppsData key={data.id}
                    data={data}></AppsData>)}
            
                </div>
        
                
        </div>
    );
};

export default Applications;