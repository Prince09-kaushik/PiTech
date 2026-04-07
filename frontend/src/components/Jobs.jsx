import { useState } from "react";
import { useNavigate } from "react-router-dom";

const jobList = [
  { title: "Frontend Developer", img: "https://cdn-icons-png.flaticon.com/512/1055/1055687.png" },
  { title: "Backend Developer", img: "https://cdn-icons-png.flaticon.com/512/2721/2721293.png" },
  { title: "Cyber Security", img: "https://cdn-icons-png.flaticon.com/512/3064/3064197.png" },
  { title: "Data Analyst", img: "https://cdn-icons-png.flaticon.com/512/4149/4149643.png" },
  { title: "Desktop Engineer", img: "https://cdn-icons-png.flaticon.com/512/3523/3523887.png" },
];

export default function Jobs() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filteredJobs = jobList.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section
      id="jobs"
      className="py-20 px-4 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-950 text-white"
    >
      <h2 className="text-4xl font-bold text-center mb-4 text-indigo-400">
        Career Opportunities 🚀
      </h2>

      <p className="text-center text-gray-300 mb-10">
        Find your dream job and grow with us
      </p>

      {/* Search */}
      <input
        type="text"
        placeholder="🔍 Search job..."
        onChange={(e) => setSearch(e.target.value)}
        className="block mx-auto mb-10 border border-gray-700 bg-gray-800 placeholder-gray-400 px-4 py-3 rounded-full w-full md:w-96 shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 text-white"
      />

      {/* Jobs Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {filteredJobs.map((job, i) => (
          <div
            key={i}
            className="bg-white text-gray-900 rounded-2xl p-6 text-center shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300"
          >
            <img src={job.img} alt={job.title} className="w-16 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-3 text-gray-900">
              {job.title}
            </h3>

            <button
              onClick={() => navigate("/apply")}
              className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-5 py-2 rounded-full hover:scale-105 transition"
            >
              Apply Now
            </button>
          </div>
        ))}

        {filteredJobs.length === 0 && (
          <p className="col-span-full text-center text-gray-400 mt-4">
            No jobs found matching "{search}"
          </p>
        )}
      </div>
    </section>
  );
}