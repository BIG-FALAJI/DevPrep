import React from "react";
import { useNavigate } from "react-router";

const Categories = ({ data, Icon }, i) => {
  const navigate = useNavigate();
  function handleNavigate() {
    navigate(`/home/${data.category}`);
  }
  return (
    <div
      onClick={handleNavigate}
      key={i}
      className="bg-[#f5f3ff] border border-purple-400 rounded-xl p-6 text-center hover:bg-purple-200 shadow-sm hover:shadow-md hover:scale-95 transition-transform duration-150 cursor-pointer"
    >
      <span className="font-bold text-purple-400 text-[1.5rem] flex justify-center ">
        {Icon && <Icon />}
      </span>
      <h1 className="font-semibold text-[1rem] text-purple-600">
        {data.category}
      </h1>

      <ul className="font-light lg:flex justify-center lg:gap-2 text-[0.8rem] md:text-[1rem] ">
        {data.topics.map((topic, i, arr) => (
          <li key={i}>
            <span>
              {topic.name}
              {i !== arr.length - 1 && ","}
            </span>
          </li>
        ))}
      </ul>
      <p className="font-light flex justify-center gap-2 ">
        {data.topics.reduce((acc, cur) => acc + cur.questions.length, 0)}
        {/* {console.log(data)} */}
      </p>
    </div>
  );
};

export default Categories;
