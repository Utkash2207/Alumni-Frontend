import React from 'react'
import Navbar from './Pages/Navbar';
import Hero from "./components/Hero";
import AlumniCard from"./components/AlumniCard";

function App() {

  const alumni = [
    {
      name: "Rahul Sharma",
      company: "Google",
      batch: "2020",
      image: "https://i.pravatar.cc/200?img=10",
      linkedin: "https://linkedin.com"
    },

    {
      name: "Priya Singh",
      company: "Microsoft",
      batch: "2019",
      image: "https://i.pravatar.cc/200?img=20",
      linkedin: "https://linkedin.com"
    },

    {
      name: "Aman Verma",
      company: "Amazon",
      batch: "2021",
      image: "https://i.pravatar.cc/200?img=15",
      linkedin: "https://linkedin.com"
    }
  ];

  return (
    <>
      <Navbar />
      <Hero />

      <div className="grid grid-cols-3 gap-8 p-10">
        {alumni.map((item, index) => (
          <AlumniCard key={index} alumni={item} />
        ))}
      </div>
    </>
  );
}

export default App;

