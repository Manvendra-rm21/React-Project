import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Heart } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();

  const [isLoggedin, setisLoggedin] = useState(false);
  const [search, setSearch] = useState("");

  // useEffect(() => {
  //   const status = sessionStorage.getItem("LoginStatus");
  //   setisLoggedin(status === "true");
  // }, []);

  useEffect(() => {
  const checkLoginStatus = () => {
    const status = sessionStorage.getItem("LoginStatus");
    setisLoggedin(status === "true");
  };

  // run once on mount
  checkLoginStatus();

  // listen for changes
  window.addEventListener("storage", checkLoginStatus);

  return () => {
    window.removeEventListener("storage", checkLoginStatus);
  };
}, []);


  return (
    <div className="navbar sticky top-0 z-20 flex justify-between p-3 items-center w-full h-20 bg-white">
      <div
        className="logo shrink-0 cursor-pointer "
        onClick={() => navigate("/")}
      >
        <img
          className="h-20 w-20 cursor-pointer
            transition-all duration-300 ease-out
            hover:scale-105
            hover:brightness-110
            "
          src="https://static.vecteezy.com/system/resources/previews/019/956/195/large_2x/netflix-transparent-netflix-free-free-png.png "
          alt=""
        />
      </div>
      <div className="flex gap-5">
        {isLoggedin ? (
          <>
            <div className="relative w-72 flex items-center justify-center">
              <input
                type="text"
                placeholder="Search cards..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-4 pr-11 py-2 rounded-full border
                   outline-none transition-all duration-300
                   focus:ring-2 focus:ring-black"
              />

              {/* SEARCH ICON */}

              <Search
                size={20}
                className="absolute right-4 top-1/2 -translate-y-1/2
                     text-gray-400"
              />
            </div>

            <div className="flex flex-col items-center ">
              <Heart size={26} color="#d20f0f" />
              <span className="font-semibold text-xl">Liked Images</span>
            </div>

            <button
              className="bg-gray-400  hover:bg-gray-700 hover:text-white hover:scale-95 text-black font-semibold px-5 py-2 cursor-pointer rounded-full border-0 text-xl"
              onClick={() => navigate("/ContactUs")}
            >
              {" "}
              Contact Us
            </button>
            <button
              className="bg-gray-400  hover:bg-gray-700 hover:text-white hover:scale-95 text-black font-semibold px-5 py-2 cursor-pointer rounded-full border-0 text-xl"
              onClick={() => navigate("/profile")}
            >
              Profile
            </button>
          </>
        ) : (
          <>
            <div className="relative w-72 flex items-center justify-center">
              <input
                type="text"
                placeholder="Search cards..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-4 pr-11 py-2 rounded-full border
                   outline-none transition-all duration-300
                   focus:ring-2 focus:ring-black"
              />

              {/* SEARCH ICON */}

              <Search
                size={20}
                className="absolute right-4 top-1/2 -translate-y-1/2
                     text-gray-400"
              />
            </div>

            

            <button
              className="bg-gray-400 hover:bg-gray-700 hover:text-white hover:scale-95 text-black font-semibold px-5 py-2 cursor-pointer rounded-full border-0 text-xl"
              onClick={() => navigate("/SignIn")}
            >
              Sign In
            </button>
            <button
              className="bg-gray-400  hover:bg-gray-700 hover:text-white hover:scale-95 text-black font-semibold px-5 py-2 cursor-pointer rounded-full border-0 text-xl"
              onClick={() => navigate("/SignUp")}
            >
              Sign Up
            </button>

            <button
              className="bg-gray-400  hover:bg-gray-700 hover:text-white hover:scale-95 text-black font-semibold px-5 py-2 cursor-pointer rounded-full border-0 text-xl"
              onClick={() => navigate("/ContactUs")}
            >
              {" "}
              Contact Us
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;
