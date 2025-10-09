import React from 'react';
import { useEffect } from 'react';
import { useState } from 'react';
import { PiDownloadSimpleBold } from "react-icons/pi";
import { MdOutlineStarPurple500 } from "react-icons/md";
import { MdRateReview } from "react-icons/md";
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const MySwal = withReactContent(Swal);

const Installation = () => {
    const [appList, setAppList] = useState([]);
    const [order, setOrder] = useState('none');
    
    useEffect(()=>{
        const savedList = JSON.parse(localStorage.getItem('appList'));
        if(savedList) setAppList(savedList);
    },[]);

    const sortedItem = (() =>{
        if(order === 'downloads-desc'){
            return [...appList].sort((a,b)=> Number(a.downloads) -Number(b.downloads))
        }else if(order === 'downloads-asc'){
            return [...appList].sort((a,b)=> Number(b.downloads) -Number(a.downloads))
        }else{
            return appList;
        }
    })();

    const handleRemove = (id) =>{
        const installedList = JSON.parse(localStorage.getItem('appList'));
        let updatedList = installedList.filter(el =>el.id !== id);
        setAppList(updatedList);
        localStorage.setItem('appList', JSON.stringify(updatedList))
        Swal.fire({
  title: "Uninstalled Successfully!",
  icon: "success",
  draggable: true
});

    }
    return (
        <div>
            
            <h1 className='text-center mt-14 text-4xl font-bold'>Your Installed Apps</h1>
            <p className='text-center mb-12 mt-3 text-[#627382]'>Explore All Trending Apps on the Market developed by us</p>
            
                <div className='flex items-center justify-between'>
                    <h2 className='text-3xl font-bold'>({appList.length}) Apps Found</h2>

        
                    <div>
                        <label className='form-control w-full max-w-s'>
                        <select className='select select-bordered' value= {order} onChange={(e)=>setOrder(e.target.value)}>
                            <option value="none">Sort by Size</option>
                            <option value="downloads-desc">Low-High</option>
                            <option value="downloads-asc">High-Low</option>
                        </select>
                    </label>
                    </div>
                </div>
                <div>
                    {sortedItem.map(app=><div key={app.id} className="card card-side bg-base-100 shadow-sm mt-10 mb-2 border p-2 flex items-center justify-between">
                        <figure className='w-[150px] h-[150px] rounded-xl'>
                            <img
                            src={app.image}
                            alt="App" />
                        </figure>
                        <div className="card-body">
                            <h2 className="card-title">{app.title}</h2>
                            <div className='flex items-center justify-between'>
                            <div className='flex gap-6 flex-row'>
                                <div className='flex items-center gap-1 text-lg text-[#54CF68] '><PiDownloadSimpleBold /> <p className='text-lg text-[#54CF68] '>{app.downloads}</p> </div>
                                <div className='flex items-center gap-1 text-lg text-[#FF8811]'><MdOutlineStarPurple500 /> <p className='text-lg text-[#FF8811]' > {app.ratingAvg}</p> </div>
                                <div><p className='text-lg font-bold' >{app.size}MB</p></div>
                            </div>
                            
                            <div className="card-actions justify-end">
                            <button onClick={()=>handleRemove(app.id)} className="btn btn-success text-lg text-white">Uninstall</button>
                            </div>
                            </div>
                            
                        </div>
                </div>
                    )}
                </div>

               
                
        </div>
    );
};

export default Installation;

{/* <div>
                    {appList.map(app=>{console.log(app);
                         <div className="card card-side bg-base-100 shadow-sm">
                        <figure>
                            <img
                            src={app.image}
                            alt="App" />
                        </figure>
                        <div className="card-body">
                            <h2 className="card-title">{app.title}</h2>
                            <p>{app.downloads}</p>
                            <p>{app.ratingAvg}</p>
                            <p>{app.size}</p>
                            <div className="card-actions justify-end">
                            <button className="btn btn-primary">Watch</button>
                            </div>
                        </div>
                </div>
                    })}
                </div> */}