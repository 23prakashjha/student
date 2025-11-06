import React from "react";
import { useState, useEffect } from "react";

export default function StudentForm({ onSubmit, selected }) {
  const [formData, setFormData] = useState({ name: "", email: "", course: "" });

  useEffect(() => {
    if (selected) setFormData(selected);
  }, [selected]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({ name: "", email: "", course: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded p-4 flex flex-col gap-2"
    >
      <input
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        className="border rounded p-2"
        required
      />
      <input
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        className="border rounded p-2"
        required
      />
      <input
        name="course"
        placeholder="Course"
        value={formData.course}
        onChange={handleChange}
        className="border rounded p-2"
        required
      />
      <button
        type="submit"
        className="bg-green-600 text-white py-2 rounded hover:bg-green-700"
      >
        {selected ? "Update Student" : "Add Student"}
      </button>
    </form>
  );
}
