import React from "react";
import { WiStars } from "react-icons/wi";
import { devPrepData } from "../../Datas/datas";
import { BiCodeAlt } from "react-icons/bi";

import Categories from "../Categories";

const FirstPart = () => {
  return (
    <section>
      <div className="bg-[#f5f3ff] text-[0.7rem] md:text-[1rem] text-purple-600 flex items-center justify-center w-fit mx-auto px-4 py-2 font-semibold rounded-full ">
        <WiStars />
        <p>Master Your Developer Interviews</p>
      </div>
      <div className="flex flex-col justify-center text-center items-center mt-4 md:mt-6">
        <h1 className="text-[1.5rem] md:text-[2.5rem] font-bold">
          Comprehensive
          <span className="text-purple-600"> Interview Prep</span>
        </h1>
        <p className="w-[90%] md:w-[70%] text-[0.8rem] md:text-[1rem] text-center text-gray-600">
          Practice with expertly crafted interview questions across all major
          areas of software development. From Frontend to DevOps, we've got you
          covered with real-world scenarios and in-depth explanations.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 px-6 my-10">
        {devPrepData.map((data, i) => {
          const Icon = data.icon;
          return <Categories key={i} data={data} Icon={Icon} />;
        })}
      </div>
    </section>
  );
};

export default FirstPart;
