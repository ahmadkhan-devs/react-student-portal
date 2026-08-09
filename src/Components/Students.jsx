import React from "react";
import students from "../data/students";
import StudentCard from "./StudentCard";

const Students = () => {
  return (
    <section to = "/students" className="bg-gray-100 min-h-screen py-16">

      <div className="max-w-7xl mx-auto px-8">

        <h1 className="text-5xl font-bold text-center">
          Our Students
        </h1>

        <p className="text-center text-gray-600 mt-4">
          Click on any student to view profile.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">

          {students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}  
            />
          ))}

        </div>

      </div>

    </section>
  );
};

export default Students;