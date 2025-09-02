import React, { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import Link from "next/link";
import { GiWitchFlight } from "react-icons/gi";

const RootNav = () => {
  const { user } = useUser();
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        setVisible(false);
      } else {
        setVisible(true);
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);
  return (
    <header className={`h-[10vh] w-full fixed z-[999] top-0 left-0 flex justify-between items-center px-[4vw] bg-gray-100 transition-transform duration-300 ${visible ? "translate-y-0" : "-translate-y-full"}`}>
      <Link href={"/"} className="flex gap-x-3 items-center">
        <span className="text-[3vw]">
          <GiWitchFlight />
        </span>
        <h1 className="text-[1.6vw] uppercase">Travel AG</h1>
      </Link>

      <nav className="flex justify-center items-center gap-4">
        {user?.publicMetadata?.role === "admin" ? (
          <Link href={"/dashboard"}>
            Admin Panel
          </Link>
        ) : (
          ""
        )}
        <SignedOut>
          <SignInButton>
            <button className="px-[1vw] py-[.5vw] border rounded-full cursor-pointer">
              Sign In
            </button>
          </SignInButton>
          <SignUpButton>
            <button className="px-[1vw] py-[.5vw] bg-blue-700 rounded-full text-white hover:bg-blue-800 transition cursor-pointer">
              Sign Up
            </button>
          </SignUpButton>
        </SignedOut>
        <SignedIn>
          <UserButton />
        </SignedIn>
      </nav>
    </header>
  );
};

export default RootNav;
