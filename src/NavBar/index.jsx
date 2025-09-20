import { CiDark, CiLight } from "react-icons/ci";
import { FaHeadSideVirus } from "react-icons/fa";
import { Context } from "../Shared/lib/ContextApi";
import { useContext } from "react";

const NavBar = () => {
  const { darkMode, handleDarkMode } = useContext(Context);
  return (
    <nav className="flex justify-between items-center py-2 px-4 border-b border-gray-200 fixed w-full z-10 bg-gray-100 top-0">
      <div className="flex items-center gap-2">
        <FaHeadSideVirus className="text-[2rem] md:text-[2.5rem] bg-[#6f72f2] text-white py-1 rounded-md" />
        <div>
          <h1 className="md:text-[1.3rem] font-bold">DevPrep</h1>
          <p className="text-[0.6rem] md:text-[0.9rem] text-purple-500 ">
            Interview Preparation Platform
          </p>
        </div>
      </div>
      <div onClick={handleDarkMode} className="flex">
        {darkMode ? <CiDark /> : <CiLight />}
      </div>
    </nav>
  );
};
export default NavBar;
