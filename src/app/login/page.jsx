'use client';
import React from 'react';
import { useFormik } from 'formik';
import axios from 'axios';
import toast from 'react-hot-toast';

const Login = () => {
  const loginForm = useFormik({
    initialValues: {
      email: '',
      password: ''
    },
    onSubmit: (values) => {
      axios.post('http://localhost:5000/user/authenticate', values)
        .then((result) => {
          toast.success('Login successful 🎉');
          localStorage.setItem('token', result.data.token);
        })
        .catch((err) => {
          console.log(err);
          toast.error('Invalid Email or Password ❌');
        });
    }
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-700 dark:from-gray-900 dark:via-gray-800 dark:to-black transition-all duration-700 p-6">
      <div className="w-full max-w-md bg-white/10 dark:bg-black/30 backdrop-blur-xl border border-white/20 dark:border-white/10 shadow-2xl rounded-3xl p-8 animate-fade-in">
        
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-wide mb-2">Welcome Back</h1>
          <p className="text-sm text-gray-700 dark:text-gray-300">Sign in to continue your journey</p>
        </div>

        {/* Google Sign-In */}
        <button
          type="button"
          className="w-full py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-lg border border-gray-300 dark:border-gray-700 bg-white/70 dark:bg-white/5 text-gray-900 dark:text-gray-100 shadow-md hover:bg-white/90 dark:hover:bg-white/10 transition-all duration-300"
        >
          <svg className="w-5 h-5" viewBox="0 0 46 47" fill="none">
            <path d="M46 24.0287C46 22.09 45.8533 20.68 45.5013 19.2112H23.4694V27.9356H36.4069C36.1429 30.1094 34.7347 33.37 31.5957 35.5731L31.5663 35.8669L38.5191 41.2719L38.9885 41.3306C43.4477 37.2181 46 31.1669 46 24.0287Z" fill="#4285F4" />
            <path d="M23.4694 47C29.8061 47 35.1161 44.9144 39.0179 41.3012L31.625 35.5437C29.6301 36.9244 26.9898 37.8937 23.4987 37.8937C17.2793 37.8937 12.0281 33.7812 10.1505 28.1412L9.88649 28.1706L2.61097 33.7812L2.52296 34.0456C6.36608 41.7125 14.287 47 23.4694 47Z" fill="#34A853" />
            <path d="M10.1212 28.1413C9.62245 26.6725 9.32908 25.1156 9.32908 23.5C9.32908 21.8844 9.62245 20.3275 10.0918 18.8588V18.5356L2.75765 12.8369L2.52296 12.9544C0.909439 16.1269 0 19.7106 0 23.5C0 27.2894 0.909439 30.8731 2.49362 34.0456L10.1212 28.1413Z" fill="#FBBC05" />
            <path d="M23.4694 9.07688C27.8699 9.07688 30.8622 10.9863 32.5344 12.5725L39.1645 6.11C35.0867 2.32063 29.8061 0 23.4694 0C14.287 0 6.36607 5.2875 2.49362 12.9544L10.0918 18.8588C11.9987 13.1894 17.25 9.07688 23.4694 9.07688Z" fill="#EB4335" />
          </svg>
          Sign in with Google
        </button>

        {/* Divider */}
        <div className="py-3 flex items-center text-xs text-gray-500 dark:text-gray-400 uppercase before:flex-1 before:border-t before:border-gray-400/30 before:me-6 after:flex-1 after:border-t after:border-gray-400/30 after:ms-6">
          OR
        </div>

        {/* Form */}
        <form onSubmit={loginForm.handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-800 dark:text-gray-200 mb-2">Email Address</label>
            <input
              type="email"
              id="email"
              onChange={loginForm.handleChange}
              value={loginForm.values.email}
              className="w-full px-4 py-3 rounded-lg bg-gray-100/50 dark:bg-white/10 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
              placeholder="you@example.com"
              required
            />
          </div>

          {/* Password */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor="password" className="block text-sm font-medium text-gray-800 dark:text-gray-200">Password</label>
              <a href="#" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">Forgot?</a>
            </div>
            <input
              type="password"
              id="password"
              onChange={loginForm.handleChange}
              value={loginForm.values.password}
              className="w-full px-4 py-3 rounded-lg bg-gray-100/50 dark:bg-white/10 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
              placeholder="••••••••"
              required
            />
          </div>

          {/* Remember Me */}
          <div className="flex items-center space-x-2">
            <input
              id="remember-me"
              name="remember-me"
              type="checkbox"
              className="h-4 w-4 text-blue-500 bg-transparent border-gray-400 dark:border-gray-600 rounded focus:ring-blue-400"
            />
            <label htmlFor="remember-me" className="text-sm text-gray-700 dark:text-gray-300">Remember me</label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-500 dark:to-indigo-500 text-white font-semibold shadow-lg hover:scale-[1.02] hover:shadow-blue-500/30 transition-all duration-300"
          >
            Sign in
          </button>
        </form>

        {/* Footer */}
        <p className="text-sm text-center text-gray-700 dark:text-gray-400 mt-6">
          Don’t have an account?{' '}
          <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline">Sign up</a>
        </p>
      </div>
    </div>
  );
};

export default Login;