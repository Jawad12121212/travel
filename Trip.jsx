import React from "react";

const Trip = ({imgUrl, title, loc, cat1, cat2}) => {
  return (
    <div className="h-[40vh] w-[25%] bg-white shadow-md rounded-lg overflow-hidden">
      <img
        className="h-[25vh] w-full object-cover object-center"
        src={imgUrl}
        alt=""
      />
      <div className="px-[1vw] flex flex-col gap-y-[.5vw]">
        <h1>{title}</h1>
        <div className="flex items-center gap-x-2">
          <img src="/assets/icons/location-mark.svg" alt="location" />
          <p className="text-xs text-gray-500 uppercase">{loc}</p>
        </div>
        <div className="flex gap-x-3 mt-[.7vw]">
          <p className="text-xs px-[.6vw] bg-pink-200 text-pink-700 rounded-full">{cat1}</p>
          <p className="text-xs px-[.6vw] bg-green-200 text-green-700 rounded-full">{cat2}</p>
        </div>
      </div>
    </div>
  );
};

export default Trip;
