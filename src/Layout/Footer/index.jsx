import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      {/* Top Section */}
      <div className="flex flex-col items-center justify-center py-10 px-6">
        <h1 className="font-extrabold text-lg md:text-xl text-gray-800">
          DevPrep
        </h1>
        <p className="text-[0.7rem] md:text-base text-gray-500 text-center mt-2 max-w-md">
          Master your developer interviews with interactive flashcards and
          resources built for modern developers.
        </p>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col md:flex-row items-center justify-between text-gray-600 text-xs md:text-sm border-t border-gray-200 py-4 px-6 gap-2">
        <p>&copy; {new Date().getFullYear()} DevPrep. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Made with <span className="text-red-500">❤️</span> for developers
        </p>
      </div>
    </footer>
  );
};

export default Footer;
