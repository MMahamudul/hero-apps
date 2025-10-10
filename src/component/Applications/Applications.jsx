import React, { useState, useEffect } from 'react';
import useApps from '../../hooks/useApps';
import AppsData from '../AppsData/AppsData';
import { Link } from 'react-router';


const Applications = () => {
  const { apps,load } = useApps();
  const [search, setSearch] = useState('');
  const [filteredApps, setFilteredApps] = useState(apps);
  const [loading, setLoading] = useState(false);

 
  useEffect(() => {
    const shapedInput = search.trim().toLowerCase();

    if (!shapedInput) {
      setFilteredApps(apps);
      setLoading(false);
      return;
    }

    setLoading(true);
    const timer = setTimeout(() => {
      const results = apps.filter(app =>
        app.title.toLowerCase().includes(shapedInput)
      );
      setFilteredApps(results);
      setLoading(false);
    }, 500); 

    return () => clearTimeout(timer);
  }, [search, apps]);
 
if(load) return <div >
    <span className="loading loading-bars loading-xs"></span>
<span className="loading loading-bars loading-sm"></span>
<span className="loading loading-bars loading-md"></span>
<span className="loading loading-bars loading-lg"></span>
<span className="loading loading-bars loading-xl"></span>
    </div>
  return (
    <div>
      <h1 className='text-center mt-14 text-4xl font-bold'>Our All Applications</h1>
      <p className='text-center mb-12 mt-3 text-[#627382]'>
        Explore All Apps on the Market developed by us. We code for Millions
      </p>

      
      <div className='flex items-center justify-between'>
        <h2 className='text-xl font-bold'>({filteredApps.length}) Apps Found</h2>
        <div>
          <label className="input relative">
            <svg
              className="h-[1em] opacity-50 absolute left-2 top-1/2 -translate-y-1/2"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </svg>
            <input
              type="search"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search Apps"
              className="pl-8"
            />
          </label>
        </div>
      </div>

      
      {loading && (
        <div className='flex justify-center items-center mt-6'>
          <div className='w-12 h-12 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin'></div>
        </div>
      )}

      
      {!loading && filteredApps.length === 0 && (
        <h1 className='text-center text-5xl text-red-800 mt-6 font-bold'>
          No apps found!!!!
        </h1>
        
      
        
        
      )}

     
      <div className='grid lg:grid-cols-4 grid-cols-1 gap-4 my-6 w-6xl'>
        {!loading &&
          filteredApps.map(data => (
            <AppsData key={data.id} data={data} />
          ))}
      </div>
    </div>
  );
};

export default Applications;
