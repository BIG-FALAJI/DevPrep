import React from "react";

const Footer = () => {
  return (
    <footer className="flex flex-col py-4 md:px-8  bg-gray-100 border-t border-gray-200">
      <div className="flex flex-col items-center justify-center my-8">
        <h1 className="font-bold">DevPrep</h1>
        <p className="text-[0.6rem] w-[60%] text-center md:w-full md:text-[1rem] text-gray-500">
          Master your developer interviews with interactive flashcards
        </p>
      </div>
      <div className="flex items-center justify-between text-[0.7rem] md:text-[1rem] border-t border-gray-200 py-4 px-6">
        <p>&copy; 2024 DevPrep.</p>
        <p>Made with ❤️ for developers</p>
      </div>
    </footer>
  );
};

export default Footer;
