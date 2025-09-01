"use client";
import { useForm } from "react-hook-form";
import { useState } from "react";

export default function AddSchool() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [message, setMessage] = useState("");

  const onSubmit = async (data) => {
    // Upload image first
    const formData = new FormData();
    formData.append("image", data.image[0]);
    const uploadRes = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });
    const { filename } = await uploadRes.json();

    // Insert into DB
    const res = await fetch("/api/schools", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, image: `/schoolImages/${filename}`, email_id: data.email }),
    });

    if (res.ok) {
      setMessage("School added successfully!");
      reset();
    } else {
      setMessage("Error adding school");
    }
  };



 return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-pink-500 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-lg">
        <h2 className="text-3xl font-bold text-center text-indigo-600 mb-6">
          ➕ Add New School
        </h2>

        {message && (
          <div
            className={`mb-4 p-3 rounded-md text-center font-medium ${
              message.includes("successfully")
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* School Name */}
          <div>
            <input
              type="text"
              placeholder="School Name"
              {...register("name", { required: "School Name is required" })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 text-gray-900 placeholder-gray-700"
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name.message}</p>
            )}
          </div>

          {/* Address */}
          <div>
            <input
              type="text"
              placeholder="Address"
              {...register("address", { required: "Address is required" })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 placeholder-gray-700 text-gray-900"
            />
            {errors.address && (
              <p className="text-red-500 text-sm">{errors.address.message}</p>
            )}
          </div>

          {/* City */}
          <div>
            <input
              type="text"
              placeholder="City"
              {...register("city", { required: "City is required" })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 placeholder-gray-700 text-gray-900"
            />
            {errors.city && (
              <p className="text-red-500 text-sm">{errors.city.message}</p>
            )}
          </div>

          {/* State */}
          <div>
            <input
              type="text"
              placeholder="State"
              {...register("state", { required: "State is required" })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 placeholder-gray-700 text-gray-900"
            />
            {errors.state && (
              <p className="text-red-500 text-sm">{errors.state.message}</p>
            )}
          </div>

          {/* Contact */}
          <div>
            <input
              type="text"
              placeholder="Contact Number"
              {...register("contact", { required: "Contact number is required" })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 placeholder-gray-700 text-gray-900"
            />
            {errors.contact && (
              <p className="text-red-500 text-sm">{errors.contact.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <input
              type="email"
              placeholder="Email"
              {...register("email", { required: "Email is required" })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 placeholder-gray-700 text-gray-900"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}
          </div>

          {/* File Upload */}
          <div>
            <label className="block cursor-pointer">
              <input
                type="file"
                accept="image/png, image/jpeg"
                {...register("image", { required: "Image is required" })}
                className="hidden"
              />
              <div className="flex justify-between items-center px-4 py-2 border rounded-lg bg-gray-50 hover:bg-gray-100">
                <span className="text-sm text-gray-600 truncate">
                  Upload School Logo/Image
                </span>
                <span className="inline-flex items-center rounded-md bg-indigo-600 px-3 py-1.5 text-white text-sm font-medium">
                  Browse
                </span>
              </div>
            </label>
            {errors.image && (
              <p className="text-red-500 text-sm">{errors.image.message}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}