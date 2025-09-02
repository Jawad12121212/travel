import React from 'react'
import Tripsdets from "@/components/Tripsdets";

const Tour = () => {
  return (
    <div className="h-[90vh] w-full mt-[1vw] grid md:grid-rows-6 md:grid-cols-5 grid-cols-1 grid-rows-6 gap-[1vw]">
          <div className="relative md:col-span-4 md:row-span-3 col-span-1 row-span-1 rounded-2xl overflow-hidden">
            <Tripsdets title={'London, United State'}/>
            <img
              className="h-full w-full object-cover object-center"
              src="/assets/images/card-img-1.png"
              alt=""
            />
          </div>
          <div className="relative md:col-span-1 md:row-span-2 col-span-1 row-span-1 rounded-2xl overflow-hidden">
            <Tripsdets title={'Bercelona Tour'}/>
            <img
              className="h-full w-full object-cover object-center"
              src="/assets/images/card-img-4.png"
              alt=""
            />
          </div>
          <div className="relative md:col-span-1 md:row-span-2 col-span-1 row-span-1 rounded-2xl overflow-hidden">
            <Tripsdets title={'Australia Tour'}/>
            <img
              className="h-full w-full object-cover object-center"
              src="/assets/images/card-img-5.png"
              alt=""
            />
          </div>
          <div className="relative md:col-span-2 md:row-span-3 col-span-1 row-span-1 rounded-2xl overflow-hidden">
            <Tripsdets title={'Bercelona Tour'}/>
            <img
              className="h-full w-full object-cover object-center"
              src="/assets/images/card-img-2.png"
              alt=""
            />
          </div>
          <div className="relative md:col-span-2 md:row-span-3 col-span-1 row-span-1 rounded-2xl overflow-hidden">
            <Tripsdets title={'Austraila Tour'}/>
            <img
              className="h-full w-full object-cover object-center"
              src="/assets/images/card-img-3.png"
              alt=""
            />
          </div>
          <div className="relative md:col-span-1 md:row-span-2 col-span-1 row-span-1 rounded-2xl overflow-hidden">
            <Tripsdets title={'Japan Tour'}/>
            <img
              className="h-full w-full object-cover object-center"
              src="/assets/images/card-img-1.png"
              alt=""
            />
          </div>
        </div>
  )
}

export default Tour