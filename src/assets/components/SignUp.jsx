import React, { useState } from "react";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";

const SignIn = () => {
  const [Email, setEmail] = useState("");
  const [Username, setUsername] = useState("");
  const [Password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = () => {
    sessionStorage.setItem("Email", Email);
    sessionStorage.setItem("Username", Username);
    sessionStorage.setItem("Password", Password);
    sessionStorage.setItem("LoginStatus", "true");
    alert("Registration Done");
    navigate("/");
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <div className="flex items-center justify-center min-h-[85vh]">
        <div className="w-[80vw] h-[70vh] bg-white rounded-3xl shadow-xl flex overflow-hidden">

          {/* LEFT IMAGES */}
          <div className="w-1/2 flex gap-4 p-6 bg-gray-200">
            <img
              className="w-1/2 rounded-2xl object-cover"
              src="https://images.unsplash.com/photo-1768637831592-0f167a7771f8?w=600"
              alt=""
            />
            <img
              className="w-1/2 rounded-2xl object-cover"
              src="https://images.unsplash.com/photo-1768591189220-5d6df21da38a?w=600"
              alt=""
            />
          </div>

          {/* RIGHT FORM */}
          <div className="w-1/2 flex flex-col justify-between p-10">
            <div className="text-center">
              <h1 className="text-xl font-semibold">
                Access Exclusive <span className="text-gray-400">Images</span>
              </h1>
              <h2 className="text-3xl font-bold mt-2">
                Sign Up to <span className="text-gray-400">Continue</span>
              </h2>
            </div>

            <div className="space-y-4 mt-6">
              <input
                type="text"
                value={Email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full p-3 rounded-xl bg-gray-100 outline-none focus:ring-2 focus:ring-black"
              />

              <input
                type="text"
                value={Username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
                className="w-full p-3 rounded-xl bg-gray-100 outline-none focus:ring-2 focus:ring-black"
              />

              <input
                type="password"
                value={Password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full p-3 rounded-xl bg-gray-100 outline-none focus:ring-2 focus:ring-black"
              />

              <button
                onClick={handleSignup}
                className="w-full bg-black text-white py-3 rounded-2xl font-semibold hover:scale-95 transition"
              >
                Sign Up
              </button>
            </div>

            <div className="flex justify-center gap-6 mt-6">
              <img className="h-8 cursor-pointer" src="/Images/facebook.png" />
              <img className="h-8 cursor-pointer" src="/Images/twitter.png" />
              <img className="h-8 cursor-pointer" src="/Images/google.png" />
              <img className="h-8 cursor-pointer" src="/Images/pinterest-logo.png" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
