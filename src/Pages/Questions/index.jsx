import React, { useState } from "react";
import { useNavigate, useParams } from "react-router";
import Button from "../../Shared/Button";
import { FaArrowLeftLong } from "react-icons/fa6";
import { BiHome } from "react-icons/bi";
import { devPrepData } from "../../Data/datas";

const Questions = () => {
  const { questions, category } = useParams();
  const data1 = devPrepData.find((item) => item.category === category);
  const data2 = data1.topics.find((item) => item.name === questions);

  const [selectedIdAnswer, setSelectedIdAnswer] = useState(null);

  function handleSelectedIdAnswer(id) {
    setSelectedIdAnswer(id !== selectedIdAnswer ? id : null);
  }

  const navigate = useNavigate();

  const quest = data2.questions;
  const initialsShowCount = 5;
  const [defaultShow, setDefaultShow] = useState(initialsShowCount);

  function handleShow() {
    if (defaultShow === initialsShowCount) {
      setDefaultShow(quest.length);
    } else setDefaultShow(initialsShowCount);
  }

  return (
    <div>
      <h1 className="text-[1.2rem] md:text-3xl font-bold text-center text-gray-800 tracking-wide my-6">
        Questions
      </h1>

      {/* Back + Home buttons */}
      <div className="flex items-center gap-3 px-4">
        <Button
          className="bg-[#f5f3ff] text-purple-600 w-fit px-4 py-2 rounded-l-xl hover:bg-purple-200 cursor-pointer border border-purple-200 text-[0.8rem] md:text-[1rem] shadow-sm transition"
          onClick={() => navigate(-1)}
        >
          <span className="flex items-center gap-2">
            <FaArrowLeftLong />
            Back
          </span>
        </Button>
        <Button
          className="bg-[#f5f3ff] text-purple-600 w-fit px-4 py-2 rounded-r-xl hover:bg-purple-200 cursor-pointer border border-purple-200 text-[0.8rem] md:text-[1rem] shadow-sm transition"
          onClick={() => navigate("/")}
        >
          <span className="flex items-center gap-2">
            <BiHome />
            Home
          </span>
        </Button>
      </div>

      {/* Questions grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 text-[0.8rem] md:text-[1rem] gap-6 px-4 md:px-8 my-10">
        {quest.slice(0, defaultShow).map(({ question, answer }, i) => (
          <p
            onClick={() => handleSelectedIdAnswer(i)}
            className={`py-12 px-6 border border-purple-400 bg-[#f5f3ff] rounded-xl text-center cursor-pointer shadow-sm hover:shadow-md hover:scale-[0.98] ${
              selectedIdAnswer === i
                ? "border-2 border-purple-700 bg-purple-500 font-semibold text-white hover:bg-purple-500"
                : "hover:bg-purple-200 text-gray-700"
            }`}
            key={i}
          >
            {selectedIdAnswer === i ? answer : question}
          </p>
        ))}

        {/* Show More button (mobile only) */}
        <Button
          onClick={handleShow}
          className="text-center bg-[#f5f3ff] text-purple-600 w-fit mx-auto px-6 py-3 rounded-br-xl rounded-tl-xl hover:bg-purple-200 cursor-pointer border border-purple-200 block md:hidden shadow-sm transition"
        >
          {defaultShow === quest.length ? "Show Less" : "Show More"}
        </Button>
      </div>
    </div>
  );
};

export default Questions;
