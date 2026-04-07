import { useEffect, useState } from "react";

const slides = [
  {
    title: "E-Commerce Platform",
    description:
      "Built a scalable e-commerce app with React, Node.js & MongoDB. Integrated Razorpay payments and optimized performance.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d",
  },
  {
    title: "AI Chat Application",
    description:
      "Developed an AI chatbot using OpenAI API with real-time messaging and smart responses using NLP.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995",
  },
  {
    title: "Portfolio Website",
    description:
      "Created a modern responsive portfolio using React & Tailwind with animations and SEO optimization.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  },
  {
    title: "Food Delivery App",
    description:
      "Designed a food ordering system with live tracking, cart system & Firebase backend.",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
  },
  {
    title: "Admin Dashboard",
    description:
      "Built an analytics dashboard using charts, authentication & role-based access using MERN stack.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      
      {/* Background Image */}
      <img
        src={slides[current].image}
        alt="slide"
        className="absolute w-full h-full object-cover transition-all duration-700"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center items-center text-center h-full px-4 text-white">
        <h1 className="text-3xl md:text-5xl font-bold mb-4 animate-fadeIn">
          {slides[current].title}
        </h1>

        <p className="max-w-2xl text-sm md:text-lg mb-6 animate-fadeIn">
          {slides[current].description}
        </p>

        <button className="bg-indigo-500 hover:bg-indigo-600 px-6 py-3 rounded-full text-sm md:text-lg transition">
          Explore Project
        </button>
      </div>

      {/* Dots */}
      <div className="absolute bottom-6 w-full flex justify-center gap-2 z-20">
        {slides.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full cursor-pointer ${
              current === index ? "bg-white" : "bg-gray-400"
            }`}
          ></div>
        ))}
      </div>
    </section>
  );
}