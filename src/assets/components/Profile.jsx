import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [Email, setEmail] = useState("");
  const [Username, setUsername] = useState("");
  const [Password, setPassword] = useState("");
  const [newPass, setNewPass] = useState("");

  // ✅ NEW STATE (added)
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false)

  const navigate = useNavigate();

  useEffect(() => {
    setEmail(sessionStorage.getItem("Email") || "");
    setUsername(sessionStorage.getItem("Username") || "");
    setPassword(sessionStorage.getItem("Password") || "");
  }, []);

  const SaveChanges = () => {
    sessionStorage.setItem("Email", Email);
    sessionStorage.setItem("Username", Username);

    if (newPass) {
      sessionStorage.setItem("Password", newPass);
      alert("Password changed successfully. Please sign in again.");
      navigate("/signin");
    } else {
      alert("Profile updated successfully");
    }
  };

  const LogOut = () => {
  sessionStorage.setItem("LoginStatus", "false");
  navigate("/SignIn");
};


  return (
    <>
      <Navbar  />

      <div className="relative min-h-screen flex justify-center w-full bg-gray-100">
        <div className="profile w-[26%] bg-white rounded-3xl shadow-xl mt-6">

          <div className="image h-52 p-6 flex justify-center bg-gray-200 rounded-t-3xl">
            <img
              className="h-40 w-40 rounded-full object-cover border-4 border-white"
              src="https://images.unsplash.com/flagged/photo-1595514191830-3e96a518989b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHByb2ZpbGUlMjBwaG90b3xlbnwwfHwwfHx8MA%3D%3D"
              alt="profile"
            />
          </div>

          <div className="info p-6 space-y-4">

            {/* Email */}
            <div>
              <label className="font-semibold">Email</label>
              <input
                value={Email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 rounded-xl bg-gray-100 outline-none"
                type="text"
              />
            </div>

            {/* Username */}
            <div>
              <label className="font-semibold">Username</label>
              <input
                value={Username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full p-3 rounded-xl bg-gray-100 outline-none"
                type="text"
              />
            </div>

            {/* Password */}
            <div>
              <label className="font-semibold">Password</label>
              <div className="relative">
                <input
                  value={Password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-3 pr-12 rounded-xl bg-gray-100 outline-none"
                  type={showPassword ? "text" : "password"}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-600 hover:text-black"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* New Password */}
            <div>
              <label className="font-semibold">New Password</label>
              <div className="relative">
                <input
                  onChange={(e) => setNewPass(e.target.value)}
                  className="w-full p-3 pr-12 rounded-xl bg-gray-100 outline-none"
                  type={showNewPassword ? "text" : "password"}
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-600 hover:text-black"
                >
                  {showNewPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button
              onClick={SaveChanges}
              className="w-full bg-black text-white py-3 rounded-2xl font-semibold hover:scale-95 transition"
            >
              Update
            </button>

            <button
              onClick={LogOut}
              className="w-full bg-red-700 text-white py-3 rounded-2xl font-semibold hover:scale-95 transition"
            >
              Log Out
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
