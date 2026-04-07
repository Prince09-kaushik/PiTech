import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function ApplyForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    gender: "",
    dob: "",
    experience: "",
    coverLetter: "",
    interviewDate: "",
    location: "",
  });
  const [resume, setResume] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const navigate = useNavigate(); // ✅ add navigate

  const handleUpload = (file) => {
    setResume(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("resume", resume);
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));

    try {
      await axios.post("http://localhost:5000/apply", data);
      setShowPopup(true);

      setFormData({
        name: "",
        email: "",
        gender: "",
        dob: "",
        experience: "",
        coverLetter: "",
        interviewDate: "",
        location: "",
      });
      setResume(null);
    } catch (err) {
      alert("Error submitting form ❌");
    }
  };

  const handlePopupOk = () => {
    setShowPopup(false);
    navigate("/"); // ✅ navigate to home on OK
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-gray-800 text-white rounded-2xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold mb-6 text-center text-indigo-400">
          Apply Now 🚀
        </h2>

        {/* Resume Upload */}
        <input
          type="file"
          onChange={(e) => handleUpload(e.target.files[0])}
          className="mb-4 w-full text-gray-900 p-2 rounded"
        />

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Form Fields */}
          <input
            value={formData.name}
            placeholder="Full Name"
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />

          <input
            value={formData.email}
            type="email"
            placeholder="Email"
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />

          <div className="flex gap-4 flex-col md:flex-row">
            <select
              value={formData.gender}
              onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
              className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>

            <input
              value={formData.dob}
              type="date"
              onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
              className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
          </div>

          <input
            value={formData.experience}
            placeholder="Experience (years)"
            onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
            className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <textarea
            value={formData.coverLetter}
            placeholder="Cover Letter"
            onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
            className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <div className="flex gap-4 flex-col md:flex-row">
            <input
              value={formData.interviewDate}
              type="date"
              onChange={(e) => setFormData({ ...formData, interviewDate: e.target.value })}
              className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />

            <select
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              <option value="">Select Location</option>
              <option value="Delhi">Delhi</option>
              <option value="Haryana">Haryana</option>
              <option value="Gurugram">Gurugram</option>
              <option value="Noida">Noida</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Faridabad">Faridabad</option>
              <option value="Bengaluru">Bengaluru</option>
              <option value="Pune">Pune</option>
              <option value="Chennai">Chennai</option>
              <option value="Jaipur">Jaipur</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 py-3 rounded text-white font-bold hover:scale-105 transition"
          >
            Apply
          </button>
        </form>
      </div>

      {/* ✅ Popup with OK button */}
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-indigo-600 p-6 rounded-xl text-white text-center animate-fadeIn">
            <h2 className="text-2xl font-bold mb-2">🎉 Thank You!</h2>
            <p>Your application has been submitted successfully.</p>
            <button
              onClick={handlePopupOk} // ✅ navigate to home
              className="mt-4 bg-white text-indigo-600 font-bold px-6 py-2 rounded hover:bg-gray-200 transition"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}