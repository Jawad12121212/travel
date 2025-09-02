import React from "react";

const Tripsdets = ({title}) => {
  return (
    <div className="h-full w-full absolute top-0 left-0">
      <p className="px-[1vw] py-[.2vw] bg-white text-red-600 absolute top-3 left-3 rounded-full text-xs">
        3.5
      </p>
      <div className="absolute bottom-3 left-3">
        <h1 className="text-white text-[2vw]">{title}</h1>
        <div className="flex gap-x-2 items-center">
          <img
            className="h-[4vh] w-[4vh] rounded-full object-cover object-center"
            src="/assets/images/james.webp"
            alt="user"
          />
          <p className="text-white text-xs">196 Activities</p>
        </div>
      </div>
    </div>
  );
};

export default Tripsdets;
