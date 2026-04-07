export default function About() {
  return (
    <section id="about" className="py-20 px-6 bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50">
      
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        {/* Image */}
        <div>
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978"
            alt=""
            className="rounded-2xl shadow-lg hover:scale-105 transition duration-300"
          />
        </div>

        {/* Content */}
        <div>
          <h2 className="text-4xl font-bold mb-4 text-indigo-600">
            About Our Company 🚀
          </h2>

          <p className="text-gray-700 mb-4 leading-relaxed">
            For more than <span className="font-semibold text-indigo-600">15 years</span>, 
            our company has been delivering innovative and high-quality software solutions 
            to clients across the globe.
          </p>

          <p className="text-gray-600 mb-4 leading-relaxed">
            We believe in <span className="font-semibold">innovation</span>, 
            <span className="font-semibold"> teamwork</span>, and 
            <span className="font-semibold"> continuous growth</span>.  
            Our mission is to empower businesses with cutting-edge technology 
            and help them achieve success in the digital world.
          </p>

          <p className="text-gray-600 mb-6 leading-relaxed">
            With a team of passionate experts, we have successfully completed 
            hundreds of projects and built long-term relationships with our clients.
          </p>

          {/* Highlights */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-xl shadow text-center">
              <h3 className="text-xl font-bold text-indigo-600">15+</h3>
              <p className="text-gray-500">Years Experience</p>
            </div>

            <div className="bg-white p-4 rounded-xl shadow text-center">
              <h3 className="text-xl font-bold text-purple-600">500+</h3>
              <p className="text-gray-500">Projects Completed</p>
            </div>

            <div className="bg-white p-4 rounded-xl shadow text-center">
              <h3 className="text-xl font-bold text-pink-600">200+</h3>
              <p className="text-gray-500">Happy Clients</p>
            </div>

            <div className="bg-white p-4 rounded-xl shadow text-center">
              <h3 className="text-xl font-bold text-indigo-600">24/7</h3>
              <p className="text-gray-500">Support</p>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}