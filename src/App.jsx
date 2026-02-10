import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Routes, Route, Link } from "react-router-dom";
import HomePage from './assets/components/HomePage'
import SignUp from './assets/components/SignUp'
import SignIn from './assets/components/SignIn'
import ContactUs from './assets/components/ContactUs';
import Profile from './assets/components/Profile';

function App() {
   return (
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/SignIn" element={<SignIn />} />
        <Route path="/SignUp" element={<SignUp />} />
        <Route path="/ContactUs" element={<ContactUs/>} />
        <Route path="/Profile" element={<Profile/>} />
      </Routes>
   )
}

export default App
