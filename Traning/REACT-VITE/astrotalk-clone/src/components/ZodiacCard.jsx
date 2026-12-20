import React from "react";

const ZodiacCard = ({ sign, dateRange, image }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 text-center w-[150px] transition hover:scale-105 cursor-pointer border-b-4 border-yellow-400">
      <div className="flex justify-center mb-3">
        <img src={image} alt={sign} className="h-24 w-24 rounded-full border-4 border-yellow-300" />
      </div>
      <h3 className="font-bold text-gray-800">{sign}</h3>
      <p className="text-sm text-gray-600">{dateRange}</p>
    </div>
  );
};

export default ZodiacCard;
