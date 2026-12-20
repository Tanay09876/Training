import React from "react";

const StudentCard = ({ name, studentClass, percentage, image, schoolName }) => {
  return (
    <div className="bg-white shadow-xl rounded-2xl p-4 w-full max-w-sm text-center hover:shadow-2xl transition-all">
      <img
        src={image}
        alt={name}
        className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
      />
      <h2 className="text-xl font-bold">{name}</h2>
      <p className="text-gray-600">{studentClass}</p>
      <p className="text-gray-700 font-medium">School: {schoolName}</p>
      <p className="mt-2 text-lg">
        Percentage:{" "}
        <span className="font-semibold">{percentage}%</span>{" "}
        {percentage >= 90 && <span className="ml-2 text-yellow-500">🏅 Topper</span>}
      </p>
    </div>
  );
};

export default StudentCard;
