import React from "react";
import { Link } from "react-router-dom";

const StudentCard = ({ student }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">

      <div className="flex justify-center">

        <img
          src={`https://ui-avatars.com/api/?name=${student.name}`}
          alt={student.name}
          className="w-24 h-24 rounded-full"
        />

      </div>

      <h2 className="text-2xl font-bold text-center mt-5">
        {student.name}
      </h2>

      <p className="text-center text-gray-600 mt-2">
        {student.department}
      </p>

      <p className="text-center mt-1">
        Semester {student.semester}
      </p>

      <p className="text-center text-green-600 font-bold mt-2">
        CGPA {student.cgpa}
      </p>

      <div className="mt-6">

        <Link
          to={`/students/${student.id}`}
          className="block bg-blue-600 hover:bg-blue-700 text-white text-center py-3 rounded-lg"
        >
          View Profile
        </Link>

      </div>

    </div>
  );
};

export default StudentCard;