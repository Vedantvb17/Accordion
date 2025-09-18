import React, { useState } from "react";
import { RiArrowDropUpLine } from "react-icons/ri";
import { RiArrowDropDownFill } from "react-icons/ri";

const Accordion = ({ items }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex == index ? null : index);
  };

  return !items || (items.length === 0) ? "No Items Available" : (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-3xl mb-4 font-bold">Accordion</h1>
        <div className="border border-gray-300 rounded-md min-w-[450px] p-8 bg-gray-100">
          {items.map((item, index) => {
            return (
              <div
                key={index}
                className="border rounded-md border-gray-600 mb-3"
              >
                <div
                  onClick={() => handleToggle(index)}
                  className="bg-gray-300 rounded-t-md p-3 cursor-pointer flex justify-between"
                >
                  {item.title}
                  {openIndex === index ? <RiArrowDropUpLine /> : <RiArrowDropDownFill />}
                </div>

                {openIndex === index && (
                  <div className="rounded-b-md bg-gray-200 p-3 ">
                    {item.content}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Accordion;
