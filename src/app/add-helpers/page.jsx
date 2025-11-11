"use client";
import React, { useState } from "react";
import { useFormik } from "formik";

const AddHelper = () => {
  const [message, setMessage] = useState("");

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      age: "",
      city: "",
    },
    onSubmit: async (values, { resetForm }) => {
      try {
        const res = await fetch("http://localhost:5000/api/add-helper", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });

        if (res.ok) {
          setMessage("Helper added successfully!");
          resetForm();
        } else {
          setMessage("Failed to add helper. Try again.");
        }
      } catch (err) {
        setMessage("Error connecting to server.");
        console.error(err);
      }
    },
  });

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-semibold text-center mb-6">Add Helper</h2>

        <form onSubmit={formik.handleSubmit} className="space-y-4">
          <input
            name="name"
            type="text"
            placeholder="Full Name"
            value={formik.values.name}
            onChange={formik.handleChange}
            className="w-full border rounded-lg p-2"
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={formik.values.email}
            onChange={formik.handleChange}
            className="w-full border rounded-lg p-2"
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={formik.values.password}
            onChange={formik.handleChange}
            className="w-full border rounded-lg p-2"
            required
          />
          <input
            name="age"
            type="number"
            placeholder="Age"
            value={formik.values.age}
            onChange={formik.handleChange}
            className="w-full border rounded-lg p-2"
            required
          />
          <input
            name="city"
            type="text"
            placeholder="City"
            value={formik.values.city}
            onChange={formik.handleChange}
            className="w-full border rounded-lg p-2"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
          >
            Add Helper
          </button>
        </form>

        {message && (
          <p className="text-center mt-4 text-gray-600 text-sm">{message}</p>
        )}
      </div>
    </div>
  );
};

export default AddHelper;
