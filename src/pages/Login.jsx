import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { useLogin } from '../api/queries';
import { useNavigate, Link } from 'react-router-dom';
import { FaEnvelope, FaLock, FaCheckCircle, FaEye, FaEyeSlash } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';


const logoUrl = '/logo.png'; 

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { error } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const [passwordVisible, setPasswordVisible] = useState(false);

  const { mutate: login, isLoading } = useLogin(() => {
    navigate("/dashboard");
  });

  const onSubmit = (data) => {
    login(data);
  };

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="flex w-full max-w-4xl mx-auto bg-white shadow-2xl rounded-2xl overflow-hidden">
        
        {/* Left Panel */}
        <div className="hidden md:flex flex-col justify-between w-1/2 p-10 text-white bg-green-600">
          <div>
            <div className="flex items-center space-x-3 mb-12">
            
                <div className="bg-white p-3 rounded-2xl">
                    <svg width="30" height="30" viewBox="0 0 24 24" className="text-green-600">
                        <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                </div>
                <h1 className="text-2xl font-bold">abc</h1>
            </div>
            <h2 className="text-4xl font-bold mb-3">Welcome Back</h2>
            <p className="text-green-100">Access your account and manage your projects</p>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-semibold">Why Choose Us?</h3>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3">
                <FaCheckCircle />
                <span>Advanced analytics and reporting</span>
              </li>
              <li className="flex items-center space-x-3">
                <FaCheckCircle />
                <span>Customizable workflows</span>
              </li>
              <li className="flex items-center space-x-3">
                <FaCheckCircle />
                <span>24/7 dedicated support</span>
              </li>
            </ul>
          </div>
        </div>

       
        <div className="w-full md:w-1/2 p-8 md:p-5">
          <div className="flex justify-start mb-10 space-x-8">
            <button className="text-xl font-bold text-gray-900 pb-2 border-b-2 border-blue-700">Login</button>
            <Link to="/signup" className="text-xl font-bold text-gray-400 pb-2">Sign Up</Link>
          </div>
          
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Login to your account</h2>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <div className="relative mt-1">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                  <FaEnvelope className="text-gray-400" />
                </span>
                <input
                  type="email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: { value: /^\S+@\S+$/i, message: "Invalid email address" }
                  })}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <div className="flex justify-between">
                <label className="block text-sm font-medium text-gray-700">Password</label>
                <a href="#" className="text-sm text-blue-600 hover:underline">Forgot password?</a>
              </div>
              <div className="relative mt-1">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                  <FaLock className="text-gray-400" />
                </span>
                <input
                  type={passwordVisible ? "text" : "password"}
                  {...register("password", { required: "Password is required" })}
                  className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
                <button type="button" onClick={togglePasswordVisibility} className="absolute inset-y-0 right-0 flex items-center pr-3">
                  {passwordVisible ? <FaEyeSlash className="text-gray-400" /> : <FaEye className="text-gray-400" />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
            </div>

            {error && <p className="text-red-500 text-sm text-center">{error}</p>}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full px-4 py-3 text-white bg-blue-700 rounded-md hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
            >
              {isLoading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <div className="flex items-center my-6">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="mx-4 text-sm text-gray-500">Or continue with</span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>
          
          <button className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-md hover:bg-gray-50">
            <FcGoogle className="mr-2 text-xl" />
            <span className="text-sm font-medium text-gray-700">Continue with Google</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;