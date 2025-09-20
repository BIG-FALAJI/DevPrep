import React, { useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router";
import { devPrepData } from "../../Datas/datas";
import Button from "../../Shared/Button";
import { FaArrowLeftLong } from "react-icons/fa6";
import { BiHome } from "react-icons/bi";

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
      <h1 className="text-[1.2rem] md:text-3xl font-bold text-center text-gray-700 tracking-wide my-6">
        Questions
      </h1>
      <div className="flex items-center gap-3">
        <Button
          className=" bg-[#f5f3ff] text-purple-600 w-fit px-3 py-2 rounded-l-xl hover:bg-purple-200 cursor-pointer border border-purple-200 text-[0.8rem] md:text-[1rem]"
          onClick={() => navigate(-1)}
        >
          <span className="flex items-center gap-2">
            <FaArrowLeftLong />
            Back
          </span>
        </Button>
        <Button
          className=" bg-[#f5f3ff] text-purple-600 w-fit px-3 py-2 rounded-r-xl hover:bg-purple-200 cursor-pointer border border-purple-200 text-[0.8rem] md:text-[1rem]"
          onClick={() => navigate("/")}
        >
          <span className="flex items-center gap-2">
            <BiHome />
            Home
          </span>
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 text-[0.8rem] md:text-[1rem] gap-4 px-4 md:px-6 my-10">
        {quest.slice(0, defaultShow).map(({ question, answer }, i) => (
          <p
            onClick={() => handleSelectedIdAnswer(i)}
            className={`py-[3rem] border border-purple-400 bg-[#f5f3ff] rounded-xl p-6 text-center hover:bg-purple-200 cursor-pointer ${
              selectedIdAnswer === i
                ? "border-2 border-purple-700 bg-purple-400 font-semibold hover:bg-purple-400 text-white "
                : ""
            } `}
            key={i}
          >
            {selectedIdAnswer === i ? answer : question}
          </p>
        ))}
        <Button
          onClick={handleShow}
          className={
            "text-center bg-[#f5f3ff] text-purple-600 w-fit mx-auto p-4 rounded-br-xl rounded-tl-xl hover:bg-purple-200 cursor-pointer border border-purple-200 block md:hidden"
          }
        >
          {defaultShow === quest.length ? "Show Less" : "Show More"}
        </Button>
      </div>
    </div>
  );
};

export default Questions;
