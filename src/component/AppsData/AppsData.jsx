import React from 'react';

const AppsData = ({data}) => {
    /* const {image,title, companyName,id,description,size, reviews, ratingAvg, downloads}= data; */
    const {image,title, companyName, reviews}= data;
    return (
        <div>
            <div className="card bg-gray-200 w-70 shadow-sm p-3 ">
  <figure>
    <img className='h-[275px] w-full rounded-xl'
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      {title}
      
    </h2>
    
    <div className=" flex card-actions justify-between">
      <div className="">{companyName}</div>
      <div className="">{reviews}</div>
    </div>
  </div>
</div>
        </div>
    );
};

export default AppsData;