import React from "react";
import { useParams, Link } from "react-router-dom";
import students from "../data/students";

const StudentDetail = () => {
  const { id } = useParams();

  const student = students.find(
    (elem) => elem.id === Number(id)
  );

  if (!student) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-10 rounded-2xl shadow-lg text-center">

          <h1 className="text-4xl font-bold text-red-600">
            Student Not Found
          </h1>

          <p className="text-gray-600 mt-4">
            The student you are looking for does not exist.
          </p>

          <Link
            to="/students"
            className="inline-block mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Back to Students
          </Link>

        </div>
      </section>
    );
  }

  return (
    <section className="bg-gray-100 min-h-screen py-16">

      <div className="max-w-4xl mx-auto">

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">

          <div className="bg-blue-600 py-10 flex flex-col items-center">

            <img
              src={`https://ui-avatars.com/api/?name=${student.name}&background=2563eb&color=fff&size=200`}
              alt={student.name}
              className="w-36 h-36 rounded-full border-4 border-white"
            />

            <h1 className="text-4xl font-bold text-white mt-5">
              {student.name}
            </h1>

            <p className="text-blue-100 mt-2">
              {student.department}
            </p>

          </div>

          <div className="grid md:grid-cols-2 gap-8 p-10">

            <div className="bg-gray-50 rounded-xl p-6">

              <h2 className="text-xl font-bold mb-5">
                Academic Information
              </h2>

              <div className="space-y-4">

                <div className="flex justify-between">
                  <span className="font-semibold">
                    Student ID
                  </span>

                  <span>{student.id}</span>
                </div>

                <div className="flex justify-between">
                  <span className="font-semibold">
                    Department
                  </span>

                  <span>{student.department}</span>
                </div>

                <div className="flex justify-between">
                  <span className="font-semibold">
                    Semester
                  </span>

                  <span>{student.semester}</span>
                </div>

                <div className="flex justify-between">
                  <span className="font-semibold">
                    CGPA
                  </span>

                  <span className="text-green-600 font-bold">
                    {student.cgpa}
                  </span>
                </div>

              </div>

            </div>

            <div className="bg-gray-50 rounded-xl p-6">

              <h2 className="text-xl font-bold mb-5">
                Contact Information
              </h2>

              <div className="space-y-4">

                <div className="flex justify-between">
                  <span className="font-semibold">
                    Email
                  </span>

                  <span>{student.email}</span>
                </div>

                <div className="flex justify-between">
                  <span className="font-semibold">
                    Phone
                  </span>

                  <span>{student.phone}</span>
                </div>

              </div>

            </div>

          </div>

          <div className="p-8 border-t flex justify-center">

            <Link
              to="/students"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg transition"
            >
              ← Back to Students
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
};

export default StudentDetail;