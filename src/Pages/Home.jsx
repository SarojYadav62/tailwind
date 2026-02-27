import React from "react";
import img from "../assets/images/img.jpeg";
import { Typewriter } from "react-simple-typewriter";

export const Home = () => {
  return (
    <div className="w-full h-157.5 flex flex-row  items-center justify-between bg-gray-100 relative px-6  overflow-hidden">
      {/* left */}
      <div className="flex-1 flex flex-col gap-6  pl-12 justify-center h-full">
        <h2 className="text-4xl font-semibold text-gray-800">
          Hi! I'm <span className="text-sky-500">Saroj Yadav</span>
        </h2>

        <h3 className="text-2xl font-medium bg-linear-to-b from-sky-300 to-blue-600 inline-block text-transparent bg-clip-text">
          <Typewriter
            words={["Web Developer", "Video Editor", "Graphics Designer"]}
            loop
            cursor
            cursorStyle="|"
            typeSpeed={60}
            deleteSpeed={40}
            delaySpeed={1000}
          />
        </h3>
        <p className="text-gray-600 max-w-md">
          I design modern websites, produce high-quality videos, and craft
          striking visuals that make your brand unforgettable. Let’s make it
          happen.
        </p>
        <button className="mt-6 w-max px-6 py-3 bg-sky-500 text-white font-semibold rounded-lg shadow-lg hover:bg-sky-600 transition-all duration-300">
          <a href="">Contact Me</a>
        </button>
      </div>
      {/* rright */}
      <div className="flex-1 relative flex justify-center items-center h-full">
        {/* Background Image */}
        <img
          src={img}
          alt="Saroj"
          className="w-80 rounded-xl shadow-2xl object-cover max-w-full max-h-full "
        />
      </div>
    </div>
  );
};