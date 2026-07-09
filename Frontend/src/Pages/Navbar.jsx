import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-10 py-5 bg-blue-600 text-white">

      <h1 className="text-3xl font-bold">
        🎓 AlumniConnect
      </h1>

      <div className="flex gap-8 text-lg">

        <a href="#">Home</a>

        <a href="#">Alumni</a>

        <a href="#">Jobs</a>

        <a href="#">About</a>

      </div>

      <button className="bg-white text-blue-600 px-5 py-2 rounded-lg">
        Login
      </button>

    </nav>
  );
};

export default Navbar;