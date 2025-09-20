import React from "react";

const Home = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="max-w-6xl w-full flex bg-white shadow-lg rounded-lg overflow-hidden">
        {/* Left Side - Picture */}
        <div className="w-1/2">
          <img
            src="/2.jpg" // apni image yahan add karein /public folder mein
            alt="Home"
            className="w-80 h-90 object-cover"
          />
        </div>

        {/* Right Side - Content */}
        <div className="w-1/2 p-10 flex flex-col justify-center">
          <h1 className="text-4xl font-bold mb-4">Welcome to My Website</h1>
          <p className="text-gray-600 mb-6">
            This is a simple Next.js 15 website with Tailwind CSS. You can navigate to About and Contact pages.
          </p>
          <div className="flex gap-4">
            <a href="/about" className="px-4 py-2 bg-blue-500 text-white rounded">
              About
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
