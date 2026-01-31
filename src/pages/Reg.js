import React, { useState } from "react";
import { Link } from "react-router-dom";
import { handleRegister } from "../utils/registrationLogic";

function Register() {
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  console.log(name,email,password,confirmPassword)
  
  

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="w-full max-w-md bg-[#0b0b0b] p-8 rounded-lg">

        <h2 className="text-white text-2xl text-center mb-6">
          Create your account
        </h2>
        <label className="text-blue-400 text-sm">Full Name</label>

        <input
          type="text"
          placeholder="fullName"
          value={name}
           className="w-full mt-1 mb-4 px-4 py-2 rounded bg-gray-100 focus:outline-none"
          onChange={(e) => setName(e.target.value)}
        />
        <label className="text-blue-400 text-sm">Email</label>

        <input
          type="email"
          placeholder="Email"
          value={email}
          className="w-full mt-1 mb-4 px-4 py-2 rounded bg-gray-100 focus:outline-none"
          onChange={(e) => setEmail(e.target.value)}
        />
        <label className="text-blue-400 text-sm">Password</label>

        <input
          type="password"
          placeholder="Password"
          value={password}
           className="w-full mt-1 mb-4 px-4 py-2 rounded bg-gray-100 focus:outline-none"
          onChange={(e) => setPassword(e.target.value)}
        />
        <label className="text-blue-400 text-sm">confirm password</label>

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          className="w-full mt-1 mb-6 px-4 py-2 rounded bg-gray-100 focus:outline-none"
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button
          onClick={() =>
            handleRegister(name, email, password, confirmPassword)
          }
          className="w-full bg-blue-600 text-white py-2 mt-4"
        >
          Register
        </button>

        <Link to="/login" className="flex w-full justify-center rounded-md bg-indigo-500 PX-2 py-1 text-sm/6 font-semibold text-gray-900 hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500  mt-4">Login</Link>
      </div>
    </div>
  );
}

export default Register;
