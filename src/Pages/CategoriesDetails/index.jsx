import React from "react";
import { Link, useNavigate, useParams } from "react-router";
import { devPrepData } from "../../Datas/datas";
import { FaArrowLeftLong } from "react-icons/fa6";
import Button from "../../Shared/Button";

const CategoriesDetails = () => {
  const { category } = useParams();
  const data = devPrepData.find((item) => item.category === category);

  const navigate = useNavigate();

  function handleClick(path) {
    navigate(`${path}`);
  }
  if (!data) {
    return <div>Category Not found</div>;
  }

  return (
    <div>
      <h1 className="text-[1.2rem] lg:text-3xl font-bold text-center text-gray-700 tracking-wide my-6">
        {data.category}
      </h1>
      <Button
        className=" bg-[#f5f3ff] text-purple-600 w-fit px-3 py-2 rounded-r-xl hover:bg-purple-200 cursor-pointer border border-purple-200 text-[0.8rem] md:text-[1rem]"
        onClick={() => navigate(-1)}
      >
        <span className="flex items-center gap-2">
          <FaArrowLeftLong />
          Back
        </span>
      </Button>
      <div className="flex flex-col gap-6 p-[15px] w-[98%] my-[1rem] ">
        {data.topics.map((topic, i) => (
          <p
            className="font-semibold rounded-xl text-[0.8rem] md:text-[1rem] hover:translate hover:scale-95 duration-150 bg-[#f5f3ff] p-6 text-center hover:bg-purple-200 shadow-sm hover:shadow-md transition-transform cursor-pointer "
            onClick={() => handleClick(topic.name)}
            key={i}
          >
            <span>{topic.name}</span>
          </p>
        ))}
      </div>
    </div>
  );
};

export default CategoriesDetails;
