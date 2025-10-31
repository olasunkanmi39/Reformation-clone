import React from "react";

const HolidaySection = ({ image, title, subtitle }) => {
  return (
    <section className="relative w-full h-[118vh] flex items-center justify-center text-center overflow-hidden  ">
      {/* Background Image */}
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 p-4"
      />


      {/* Centered Text */}
      <div className="relative z-10 text-white px-4">
        <h1 className="text-4xl md:text-6xl font-semibold mb-4">{title}</h1>
        <p className="text-lg md:text-2xl italic">{subtitle}</p>
      </div>
    </section>
    
  );
};

export default HolidaySection;












