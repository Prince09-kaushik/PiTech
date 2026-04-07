export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 px-6 bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white relative overflow-hidden"
    >
      {/* Subtle Glow Effects */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-purple-700 opacity-20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-indigo-700 opacity-20 rounded-full blur-3xl"></div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <h2 className="text-4xl font-bold mb-4">
          Contact Us 📞
        </h2>
        <p className="mb-10 text-lg text-gray-300">
          We'd love to connect with you!
        </p>

        {/* Contact Card */}
        <div className="bg-white text-gray-800 rounded-2xl shadow-xl p-8 flex flex-col md:flex-row items-center gap-8">
          
          {/* Owner Image */}
          <div className="flex-shrink-0">
            <img
              src="https://randomuser.me/api/portraits/men/75.jpg"
              alt="Owner"
              className="w-40 h-40 object-cover rounded-full border-4 border-indigo-500 shadow-md hover:scale-105 transition duration-300"
            />
          </div>

          {/* Owner Info */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold mb-2 text-indigo-600">
              Prem Kumar
            </h3>

            <p className="mb-2 text-gray-700">
              <strong>Email:</strong> PiTech23@gmail.com
            </p>
            <p className="mb-3 text-gray-700">
              <strong>Phone:</strong> +91 8965745644
            </p>

            <p className="text-gray-600 leading-relaxed mb-4">
              Prem Kumar is a highly experienced IT professional with a 
              <span className="font-semibold text-indigo-600"> Master’s Degree in Computer Science</span>. 
              He has over 
              <span className="font-semibold text-indigo-600"> 15+ years of experience</span> in the IT industry.
              <br /><br />
              Throughout his career, he has successfully worked on numerous large-scale projects, 
              delivering innovative and high-quality solutions to clients worldwide. His expertise 
              includes software development, system architecture, cybersecurity, and data analysis.
              <br /><br />
              He is passionate about technology, leadership, and helping businesses grow through 
              modern digital solutions.
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start mt-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full transition"
              >
                LinkedIn
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full transition"
              >
                Facebook
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-full transition"
              >
                Instagram
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}