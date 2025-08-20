import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSignup } from '../api/queries';
import { useNavigate, Link } from 'react-router-dom';
import { FaUser, FaEnvelope, FaPhone, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';

const Signup = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { mutate: signupUser, isLoading, error: apiError } = useSignup();

  const [passwordVisible, setPasswordVisible] = useState(false);

  const onSubmit = (formData) => {
    signupUser(formData, {
      onSuccess: () => {
        navigate("/");
      },
      onError: (err) => {
        console.error("Signup failed:", err?.response?.data || err.message);
      }
    });
  };

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  
  const sideImageUrl = "https://images.pexels.com/photos/3184433/pexels-photo-3184433.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1";

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-200">
      <div className="flex w-full max-w-5xl h-[500px]  bg-white shadow-2xl rounded-2xl overflow-hidden">
        
      
        <div className="hidden md:block w-1/2">
          <img 
            className="w-full h-full object-cover" 
            src={sideImageUrl} 
            alt="A team working in a modern office" 
          />
        </div>

    
        <div className="w-full md:w-1/2 p-8 md:p-5">
          <div className="flex justify-start mb-8 space-x-8">
            <Link to="/" className="text-xl font-bold text-gray-400 pb-2">Login</Link>
            <button className="text-xl font-bold text-gray-900 pb-2 border-b-2 border-blue-700">Sign Up</button>
          </div>
          
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Create an account</h2>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-2 gap-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700">Full name</label>
                <div className="relative mt-1">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3"><FaUser className="text-gray-400" /></span>
                  <input
                    type="text"
                    placeholder="John Doe"
                    {...register("name", { required: "Name is required" })}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <div className="relative mt-1">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3"><FaEnvelope className="text-gray-400" /></span>
                  <input
                    type="email"
                    placeholder="you@example.com"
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
                <label className="block text-sm font-medium text-gray-700">Phone number</label>
                <div className="relative mt-1">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3"><FaPhone className="text-gray-400" /></span>
                  <input
                    type="text"
                    placeholder="1234567890"
                    {...register("phone", {
                      required: "Phone number is required",
                      pattern: { value: /^[0-9]{10}$/, message: "Phone must be 10 digits" }
                    })}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Password</label>
                <div className="relative mt-1">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3"><FaLock className="text-gray-400" /></span>
                  <input
                    type={passwordVisible ? "text" : "password"}
                    placeholder="••••••••"
                    {...register("password", {
                      required: "Password is required",
                      minLength: { value: 8, message: "Must be 8+ characters" }
                    })}
                    className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
                  <button type="button" onClick={togglePasswordVisibility} className="absolute inset-y-0 right-0 flex items-center pr-3">
                    {passwordVisible ? <FaEyeSlash className="text-gray-400" /> : <FaEye className="text-gray-400" />}
                  </button>
                </div>
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
              </div>
            </div>

            {apiError && <p className="text-red-500 text-sm text-center">{apiError?.response?.data?.message || "An unexpected error occurred."}</p>}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full px-4 py-3 text-white bg-blue-700 rounded-md hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
            >
              {isLoading ? "Creating Account..." : "Sign up"}
            </button>
          </form>

          <div className="flex items-center my-6">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="mx-4 text-sm text-gray-500">Or continue with</span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>
          
          <button type="button" className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-md hover:bg-gray-50">
            <FcGoogle className="mr-2 text-xl" />
            <span className="text-sm font-medium text-gray-700">Sign up with Google</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Signup;