import React from "react";
import { useEffect, useState } from "react";
import API from "../api.js";
import StudentForm from "./StudentForm.jsx";

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchStudents = async () => {
    const res = await API.get("/");
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleAddOrUpdate = async (data) => {
    if (selected) {
      await API.put(`/${selected._id}`, data);
    } else {
      await API.post("/", data);
    }
    setSelected(null);
    setShowForm(false);
    fetchStudents();
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this student?")) {
      await API.delete(`/${id}`);
      fetchStudents();
    }
  };

  return (
    <div className="max-w-5xl mx-auto mt-10">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Student List</h2>
        <button
          onClick={() => {
            setSelected(null);
            setShowForm(true);
          }}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          + Add Student
        </button>
      </div>

      {showForm && (
        <StudentForm
          onSubmit={handleAddOrUpdate}
          selected={selected}
        />
      )}

      <table className="min-w-full mt-6 border rounded-lg shadow-md">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 text-left">NAME</th>
            <th className="p-3 text-left">EMAIL</th>
            <th className="p-3 text-left">COURSE</th>
            <th className="p-3 text-left">ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s._id} className="border-t">
              <td className="p-3">{s.name}</td>
              <td className="p-3">{s.email}</td>
              <td className="p-3">{s.course}</td>
              <td className="p-3 flex gap-2">
                <button
                  onClick={() => {
                    setSelected(s);
                    setShowForm(true);
                  }}
                  className="bg-blue-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(s._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
