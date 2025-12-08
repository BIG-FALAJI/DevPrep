import React from "react";
import { WiStars } from "react-icons/wi";
import Categories from "../Categories";
import { devPrepData } from "../../Data/datas";

const FirstPart = () => {
  return (
    <section className="py-10 md:py-16 bg-gradient-to-b from-white to-purple-50">
      {/* Badge */}
      <div className="flex items-center justify-center">
        <div className="bg-purple-100 text-[0.75rem] md:text-sm text-purple-600 flex items-center gap-1 px-4 py-2 font-semibold rounded-full shadow-sm">
          <WiStars className="text-lg md:text-xl" />
          <p>Master Your Developer Interviews</p>
        </div>
      </div>

      {/* Title + Subtitle */}
      <div className="flex flex-col justify-center text-center items-center mt-6">
        <h1 className="text-[1.75rem] md:text-[2.75rem] font-extrabold leading-snug">
          Comprehensive <span className="text-purple-600">Interview Prep</span>
        </h1>
        <p className="w-[90%] md:w-[70%] text-[0.9rem] md:text-base text-gray-600 mt-3">
          Practice with expertly crafted interview questions across all major
          areas of software development. From Frontend to DevOps, we've got you
          covered with real-world scenarios and in-depth explanations.
        </p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5 px-6 mt-10">
        {devPrepData.map((data, i) => {
          const Icon = data.icon;
          return <Categories key={i} data={data} Icon={Icon} />;
        })}
      </div>
    </section>
  );
};

export default FirstPart;
