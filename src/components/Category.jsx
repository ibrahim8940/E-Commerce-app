import React from "react";
import { useData } from "../context/useData";
import { useNavigate } from "react-router-dom";

export const Category = () => {
  const { categoryOnlyData } = useData();
  const navigate = useNavigate();

  return (
    <div className="bg-[#101029] py-8">
      <div className="flex flex-wrap gap-4 justify-center ">
        {categoryOnlyData.map((category, index) => (
          <div key={index}>
            <button
              onClick={() => navigate(`category/${category}`)}
              className="px-3 py-1 bg-linear-to-r from-red-500 to-purple-500 uppercase text-white rounded-md cursor-pointer"
            >
              {category}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
