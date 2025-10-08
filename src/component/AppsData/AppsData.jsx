import React from 'react';
import { MdOutlineFileDownload } from "react-icons/md";
import { IoMdStar } from "react-icons/io";

const AppsData = ({data}) => {
    /* const {image,title, companyName,id,description,size, reviews, ratingAvg, downloads}= data; */
    const {image,title, downloads, ratingAvg}= data;
    
    return (
        <div>
            <div className="card w-70 bg-gray-50 shadow-sm p-4 border-gray-400">
  <figure>
    <img className='h-[275px] w-full rounded-xl'
      src={image}
      alt="App" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      {title}
      
    </h2>
    
    <div className=" flex card-actions justify-between">
      <div className="badge badge-outline bg-[#F1F5E8]  text-[#00D390] p-3"><MdOutlineFileDownload />{downloads}</div>
      <div className="badge badge-outline bg-[#FFF0E1] text-[#FF8811] p-3"><IoMdStar />{ratingAvg}</div>
    </div>
  </div>
</div>
        </div>
    );
};

export default AppsData;