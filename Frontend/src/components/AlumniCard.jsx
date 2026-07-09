import React from "react";

const AlumniCard = ({ alumni }) => {
  return (
    <div className="shadow-lg rounded-xl p-5 text-center hover:shadow-2xl">

      <img
        src={alumni.image}
        alt={alumni.name}
        className="w-32 h-32 rounded-full mx-auto"
      />

      <h2 className="text-2xl mt-4 font-bold">
        {alumni.name}
      </h2>

      <p>{alumni.company}</p>

      <p>Batch {alumni.batch}</p>

      <button
        onClick={() => 
          window.open(alumni.linkedin, "_blank")}
        className="mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg"
      >
        Connect
      </button>

    </div>
  );
};

export default AlumniCard;