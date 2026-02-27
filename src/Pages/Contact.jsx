import React from "react";
import image from "../assets/image.jpg"

export const Contact = () => {
  return(
    <>
    <div className="w-full h-full flex justify-center items-center">
  <div className="w-[80%] h-[500px] flex rounded-2xl overflow-hidden shadow-lg">
    
    <div className="w-1/2 h-full">
      <img
        src={image}
        alt="side"
        className="w-full h-full object-cover"
      />
    </div>


    <div className="w-1/2 h-full flex flex-col justify-center px-10 bg-white">
      <h1 className="text-2xl font-semibold text-center mb-2">
        Get in Touch 👋
      </h1>
      <p className="text-center text-gray-500 mb-6">
        Send us a message and we'll reply soon
      </p>

      <form
      action="https://formsubmit.co/sarojyadav2062abc@gmail.com" method="POST" 
      className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Your full name"
          className="border rounded-md px-4 py-2 outline-none focus:border-blue-500"
        />

        <input
          type="email"
          placeholder="your@email.com"
          className="border rounded-md px-4 py-2 outline-none focus:border-blue-500"
        />

        <textarea
          placeholder="Write your message here..."
          rows="4"
          className="border rounded-md px-4 py-2 outline-none resize-none focus:border-blue-500"
        ></textarea>

        <button
          type="submit"
          className="bg-blue-600 text-black py-2 rounded-md hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </form>
    </div>

  </div>
</div>
    </>
  )
};
