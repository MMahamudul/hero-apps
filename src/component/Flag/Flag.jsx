import React from 'react';

const Flag = () => {
    return (
        <div className="bg-gradient-to-r from-purple-600 to-indigo-500 text-white py-16">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          Trusted By Millions, Built For You
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
         
          <div>
            <p className="text-sm uppercase tracking-wider text-purple-200">
              Total Downloads
            </p>
            <h3 className="text-5xl font-bold mt-2">29.6M</h3>
            <p className="text-sm text-purple-200 mt-2">
              21% More Than Last Month
            </p>
          </div>

          
          <div>
            <p className="text-sm uppercase tracking-wider text-purple-200">
              Total Reviews
            </p>
            <h3 className="text-5xl font-bold mt-2">906K</h3>
            <p className="text-sm text-purple-200 mt-2">
              46% More Than Last Month
            </p>
          </div>

          <div>
            <p className="text-sm uppercase tracking-wider text-purple-200">
              Active Apps
            </p>
            <h3 className="text-5xl font-bold mt-2">132+</h3>
            <p className="text-sm text-purple-200 mt-2">
              31 More Will Launch
            </p>
          </div>
        </div>
      </div>
    </div>
    );
};

export default Flag;