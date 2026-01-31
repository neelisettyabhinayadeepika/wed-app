import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../utils/authcheck";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth;

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("/db.json"); 
      const data = await response.json();

  
      const user = data.users.find(
        (u) => u.email === email && u.password === password
      );

      if (!user) {
        alert("Email or password is incorrect");
        return;
      }

      
      login(user);

    
      navigate("/dashboard");

    } catch (err) {
      console.error(err);
      alert("Error fetching user data");
    }
  };

  return (
    <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8 bg-black">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <h2 className="mt-10 text-center text-2xl font-bold text-white">
          Sign in to your account
        </h2>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <form onSubmit={handleLogin} className="space-y-6">

          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="block w-full rounded-md px-3 py-2"
          />

          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="block w-full rounded-md px-3 py-2"
          />

          <button
            type="submit"
            className="w-full bg-indigo-500 text-white py-2 rounded"
          >
            Sign in
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Not a member?{" "}
          <Link to="/reg" className="text-indigo-500">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}