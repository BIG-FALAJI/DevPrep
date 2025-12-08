import React from "react";
import { useNavigate, useParams } from "react-router";
import { FaArrowLeftLong } from "react-icons/fa6";
import Button from "../../Shared/Button";
import { devPrepData } from "../../Data/datas";

const CategoriesDetails = () => {
  const { category } = useParams();
  const data = devPrepData.find((item) => item.category === category);

  const navigate = useNavigate();

  function handleClick(path) {
    navigate(`${path}`);
  }

  if (!data) {
    return (
      <div className="flex justify-center items-center h-[50vh] text-gray-500 font-medium">
        Category Not Found
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Title */}
      <h1 className="text-xl md:text-3xl font-extrabold text-center text-gray-800 tracking-wide mb-6">
        {data.category}
      </h1>

      {/* Back Button */}
      <Button
        className="flex items-center gap-2 bg-purple-50 text-purple-600 w-fit px-3 py-2 rounded-lg hover:bg-purple-200 cursor-pointer border border-purple-200 text-sm md:text-base font-medium transition"
        onClick={() => navigate(-1)}
      >
        <FaArrowLeftLong />
        Back
      </Button>

      {/* Topics */}
      <div className="grid grid-cols-1 gap-5 mt-8">
        {data.topics.map((topic, i) => (
          <div
            key={i}
            onClick={() => handleClick(topic.name)}
            className="font-semibold text-sm md:text-base bg-purple-50 text-gray-700 rounded-xl p-6 text-center cursor-pointer shadow-sm hover:shadow-md hover:bg-purple-200 hover:-translate-y-1 transition-all duration-200"
          >
            {topic.name}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoriesDetails;
