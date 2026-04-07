import { useState } from "react";

export default function Footer() {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [reviews, setReviews] = useState([]);

  const handleSubmit = () => {
    if (!rating || !comment) return;

    setReviews([...reviews, { rating, comment }]);
    setRating(0);
    setComment("");
  };

  return (
    <footer className="bg-black text-white pt-10 pb-6 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">

        {/* Company Info */}
        <div>
          <h2 className="text-xl font-bold mb-4">PiTech Technologies</h2>
          <p className="text-gray-400 text-sm">
            Building modern digital solutions with cutting-edge technology.
          </p>
        </div>

        {/* Address */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Address</h3>
          <p className="text-gray-400 text-sm">
            123 Tech Street,<br />
            Dehradun, Uttarakhand,<br />
            India - 248001
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#" className="hover:text-white">About</a></li>
            <li><a href="#" className="hover:text-white">Services</a></li>
            <li><a href="#" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        {/* Rating Section */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Rate Us ⭐</h3>

          {/* Stars */}
          <div className="flex mb-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                onClick={() => setRating(star)}
                className={`cursor-pointer text-2xl ${
                  star <= rating ? "text-yellow-400" : "text-gray-500"
                }`}
              >
                ★
              </span>
            ))}
          </div>

          {/* Comment Box */}
          <textarea
  placeholder="Write your comment..."
  value={comment}
  onChange={(e) => setComment(e.target.value)}
  className="w-full p-2 rounded bg-white text-black placeholder-gray-500 mb-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
/>

          <button
            onClick={handleSubmit}
            className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded text-sm"
          >
            Submit
          </button>

          {/* Reviews Display */}
          <div className="mt-4 max-h-32 overflow-y-auto">
            {reviews.map((r, i) => (
              <div key={i} className="text-sm text-gray-300 mb-2 border-b border-gray-700 pb-2">
                <div className="text-yellow-400">
                  {"★".repeat(r.rating)}
                </div>
                <p>{r.comment}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} PiTech Technologies. All rights reserved.
      </div>
    </footer>
  );
}