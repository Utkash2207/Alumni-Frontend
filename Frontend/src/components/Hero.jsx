import React from "react";

const Hero = () => {
  return (
    <div className="text-center py-20 bg-gray-100">

      <h1 className="text-5xl font-bold">
        Connect With Your Alumni
      </h1>

      <p className="mt-5 text-xl text-gray-600">
        Find seniors, mentors and opportunities.
      </p>

      <input
        type="text"
        placeholder="Search Alumni..."
        className="mt-8 border p-4 rounded-lg w-[400px]"
      />

    </div>
  );
};

export default Hero;