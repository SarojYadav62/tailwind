import React from "react";
import img from "../assets/images/img.jpeg";
import img1 from "../assets/images/img1.jpeg";
import img2 from "../assets/images/img2.jpeg";
import img3 from "../assets/images/img3.jpeg";
import img4 from "../assets/images/img4.jpeg";
import img5 from "../assets/images/img5.jpeg";
export const Portfolio = () => {
  const[selectedImage, setSelectedImage] = React.useState(null);
  const closeModal =()=> setSelectedImage(null);
  const ram = [img, img1, img2, img3, img4, img5];
  return (
    <>
    <div className=" w-full h-full p-5 gap-5  grid grid-cols-3">
      {ram.map((b) => (
        <div className="shadow-md transform transition-all hover:-translate-y-2 duration-500 rounded-md"
        onClick={()=> setSelectedImage(b)}>
          <img src={b} alt="firsimg" className="h-full w-full object-cover" />
        </div>
         ))}
         </div>
      {selectedImage &&(
        <div
        className="fixed inset-0 backdrop-blur-sm bg-opacity-60 flex items-center justify-center z-50" 
        onClick={closeModal}>
        <div className="relative" onClick={(b)=> b.stopPropagation()}>
        <button onClick={closeModal} className="absolute -top-4 -right-4 bg-white rounded-full shadow-lg text-gray-700 hover:text-red-500 text-2xl w-10 h-10 flex items-center justify-center">X</button>
        <img src={selectedImage} className="max-w-[80vw] max-h-[80vh] rounded-lg object-contain" />
        </div>
        </div>
      )}
      </>
  );
};