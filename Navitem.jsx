"use client";
import React from "react";
import Link from "next/link";
import { GiWitchFlight } from "react-icons/gi";
import cn from "clsx";
import { usePathname } from "next/navigation";
import { UserButton, useUser } from "@clerk/nextjs";

const Navitem = () => {
  const pathname = usePathname();
  const { user } = useUser();

  const nav = [
    { name: "Dashboard", link: "/dashboard" },
    { name: "All Users", link: "/all-users" },
    { name: "ALL Trips", link: "/trips" },
  ];

  return (
    <div className="h-screen w-[270px] bg-white px-[2vw] pt-[2vw] flex flex-col justify-between">
      {/* Header */}
      <header>
        <Link href={"/"} className="border-b-[.9px] pb-[1.5vw]">
          <h1 className="flex gap-x-2 items-center text-[1.6vw] uppercase">
            <span className="text-[3vw]">
              <GiWitchFlight />
            </span>
            Travel Age
          </h1>
        </Link>

        {/* Nav Links */}
        <nav className="flex flex-col gap-y-3 pt-[4vw]">
          {nav.map((item, i) => (
            <Link
              href={item.link}
              key={i}
              className={cn(
                "px-[1vw] py-[1vw] rounded-lg",
                pathname === item.link
                  ? "bg-blue-700 text-white"
                  : "hover:bg-gray-300"
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </header>

      {/* Footer (Current User Info) */}
      <footer className="h-[10vh] flex items-center gap-3">
        <UserButton afterSignOutUrl="/" />

        {user && (
          <article>
            <p className="font-semibold">
              {user.firstName} {user.lastName}
            </p>
            <p className="text-sm text-gray-600">
              {user.primaryEmailAddress?.emailAddress}
            </p>
          </article>
        )}
      </footer>
    </div>
  );
};

export default Navitem;
