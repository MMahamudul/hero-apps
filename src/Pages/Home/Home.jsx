import React from 'react';
import { useLoaderData } from 'react-router';
import AppsData from '../../component/AppsData/AppsData';

const Home = () => {
    const homeData = useLoaderData();
    console.log(homeData)
    return (
        <div className='grid grid-cols-4 sm:grid-cols-1 gap-4 my-6 w-6xl'>
            {homeData.map(data =><AppsData key={data.id}
            data={data}></AppsData>)}
            
        </div>
    );
};

export default Home;