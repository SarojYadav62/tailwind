import { NavLink } from "react-router-dom";
import img from "../assets/images/img.jpeg";
import { FaDownload } from "react-icons/fa6";

const linkClasses = ({ isActive }) => `
flex item-center gap-4 px-6 py-3 rounded-lg transition-all duration-300 ${
  isActive
    ? "bg-white/30 shadow-lg scale-105"
    : "hover:bg-white/20  hover:scale-105"
}`;
function SideBar() {
  return (
    <div className="w-80 h-screen text-white flex flex-col justify-between px-6 py-10 shadow-2xl bg-linear-to-b from-sky-500 to-blue-700">
      <div className="text-center">
        <h2 className="font-extrabold text-2xl">SAROJ YADAV</h2>
        <p className="font-semibold py-3">FRONTEND DEVELOPER.</p>
      </div>
      <div className="flex flex-col items-center justify-center">
        <img
          src={img}
          alt="myimg"
          className="w-35 h-35 rounded-[100%] shadow-2xl" />
      </div>
      <div className="flex flex-col justify-center gap-5 mb-3">
        <NavLink to="/" className={linkClasses}>
          <p className="font-medium text-lg ">Home</p>
        </NavLink>
        <NavLink to="/contact" className={linkClasses}>
          <p className="font-medium text-lg">Contact</p>
        </NavLink>
        <NavLink to="/service" className={linkClasses}>
          <p className="font-medium text-lg">Service</p>
        </NavLink>
        <NavLink to="/portfolio" className={linkClasses}>
          <p className="font-medium text-lg">Portfolio</p>
        </NavLink>
      </div>
      <div className="text-center flex items-center justify-center">
        <a 
          href="#"  
          className="inline-flex items-center px-10 py-2.5  bg-white/90 text-black font-bold rounded-full 
          shadow-black gap-3 hover:scale-105 duration-300 transition-all"
        >
          DOWNLOAD CV 
              <FaDownload  className=' text-black' />
        </a>
    
      </div>
    </div>
  );
}

export default SideBar;
