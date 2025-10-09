import React from 'react';
import { Link} from 'react-router';
import AppsData from '../../component/AppsData/AppsData';
import useApps from '../../hooks/useApps';
import Banner from '../../component/Banner/Banner';
import Flag from '../../component/Flag/Flag';

const Home = () => {
    const {apps, loading} = useApps()
    const homeData = apps.slice(0,8)
    if(loading) return <div >
    <span className="loading loading-bars loading-xs"></span>
<span className="loading loading-bars loading-sm"></span>
<span className="loading loading-bars loading-md"></span>
<span className="loading loading-bars loading-lg"></span>
<span className="loading loading-bars loading-xl"></span>
    </div>
    return (
        
        <div>
            <Banner></Banner>
            <Flag></Flag>
            <h1 className='text-center mt-14 text-4xl font-bold'>Trending Apps</h1>
            <p className='text-center mb-12 mt-3 text-[#627382]'>Explore All Trending Apps on the Market developed by us</p>
            
                <div 
                    className='grid lg:grid-cols-4 grid-cols-1 gap-4 my-6 w-6xl'>
                    {homeData.map(data =><AppsData key={data.id}
                    data={data}></AppsData>)}
            
                </div>
                <div className='flex justify-center'>
                    <Link to ='/apps' className='btn btn-primary text-2xl  p-6 my-6 '>See All</Link>
                </div>
                
        </div>
        
    );
};

export default Home;