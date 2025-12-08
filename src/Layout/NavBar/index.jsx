import { CiDark, CiLight } from "react-icons/ci";
import { FaHeadSideVirus } from "react-icons/fa";
import { Context } from "../../Shared/lib/ContextApi";
import { useContext } from "react";

const NavBar = () => {
  const { darkMode, handleDarkMode } = useContext(Context);
  return (
    <nav className="flex justify-between items-center py-3 px-6 fixed w-full top-0 z-50 shadow-md bg-white text-gray-900 border-b border-gray-200">
      {/* Logo + Title */}
      <div className="flex items-center gap-3">
        <FaHeadSideVirus className="text-3xl md:text-4xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white p-1.5 rounded-lg shadow-md" />
        <div>
          <h1 className="text-lg md:text-xl font-extrabold tracking-wide">
            DevPrep
          </h1>
          <p className="text-[0.65rem] md:text-sm text-purple-500 font-medium">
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
