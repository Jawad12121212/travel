"use client"
import React from "react";
import cn from 'clsx'
import { usePathname } from "next/navigation";

const Header = ({title, des, btn = 'Click Me'}) => {
  const path = usePathname()
  return (
    <div className={cn('flex justify-between', path==='/' && 'flex-col items-start gap-y-[2vw]')}>
      <div>
        <h1 className={cn("text-[1.5vw]", path === '/' && 'md:text-[5vw] leading-none md:w-[35%] mb-[1vw] text-[50px]')}>{title}</h1>
        <p className={cn('text-xs', path==='/' && 'md:w-[45%] md:text-[1vw] text-[15px]')}>
          {des}
        </p>
      </div>
      <button className='bg-blue-800 text-white px-[2vw] cursor-pointer py-[.5vw] rounded-md'>{btn}</button>
    </div>
  );
};

export default Header;
