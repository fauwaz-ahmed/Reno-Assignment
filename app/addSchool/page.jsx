"use client";
import { useForm } from "react-hook-form";
import axios from "axios";

export default function AddSchool() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      await axios.post("/api/schools", data);
      alert("School added successfully!");
      reset();
    } catch (err) {
      alert("Error saving school data");
    }
  };

  return (
    <div className="max-w-xl mx-auto my-10 p-8 bg-white shadow-lg rounded-xl">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">Register School</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4">
        <div>
          <label className="block text-sm font-medium">School Name</label>
          <input {...register("name", { required: "Name is required" })} className="w-full mt-1" />
          {errors.name && <span className="text-red-500 text-xs">{errors.name.message}</span>}
        </div>

        <div>
          <label className="block text-sm font-medium">Email ID</label>
          <input {...register("email_id", { 
            required: "Email is required", 
            pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" } 
          })} className="w-full mt-1" />
          {errors.email_id && <span className="text-red-500 text-xs">{errors.email_id.message}</span>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <input {...register("city", { required: true })} placeholder="City" />
          <input {...register("state", { required: true })} placeholder="State" />
        </div>

        <textarea {...register("address", { required: true })} placeholder="Full Address" className="w-full" />
        
        <input {...register("contact", { required: true })} type="number" placeholder="Contact Number" />
        
        <div>
          <label className="block text-sm font-medium">Image URL / Filename</label>
          <input {...register("image", { required: true })} placeholder="e.g., school1.jpg" />
        </div>

        <button type="submit" className="bg-blue-600 text-white py-2 rounded-lg font-bold hover:bg-blue-700 mt-4 transition">
          Submit School Data
        </button>
      </form>
    </div>
  );
}