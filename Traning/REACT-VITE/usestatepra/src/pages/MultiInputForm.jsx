import React, { useState } from "react";

function MultiInputForm() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [submittedData, setSubmittedData] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) return;
    setSubmittedData([...submittedData, formData]);
    setFormData({ name: "", email: "", phone: "" });
  };

  return (
    <div className="min-h-screen  p-6 flex flex-col items-center">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
          User Details Form
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="tel"
            name="phone"
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
          >
            Submit
          </button>
        </form>
      </div>

      {submittedData.length > 0 && (
        <div className="mt-10 w-full max-w-3xl">
          <h3 className="text-2xl font-semibold mb-4 text-gray-700">
            Submitted Users
          </h3>
          <div className="overflow-x-auto bg-white shadow-md rounded-lg">
            <table className="min-w-full border border-gray-200">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="py-3 px-6 border">Name</th>
                  <th className="py-3 px-6 border">Email</th>
                  <th className="py-3 px-6 border">Phone</th>
                </tr>
              </thead>
              <tbody>
                {submittedData.map((user, index) => (
                  <tr
                    key={index}
                    className="hover:bg-gray-50 text-gray-800 text-center"
                  >
                    <td className="py-3 px-6 border">{user.name}</td>
                    <td className="py-3 px-6 border">{user.email}</td>
                    <td className="py-3 px-6 border">{user.phone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default MultiInputForm;
