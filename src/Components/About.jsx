import React from "react";

const About = () => {
  return (
    <section to = "/about" className="bg-gray-100 min-h-screen py-16">

      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center">

          <h1 className="text-5xl font-bold text-gray-800">
            About CampusHub
          </h1>

          <p className="mt-5 text-gray-600 text-lg max-w-3xl mx-auto">
            CampusHub is a modern student management portal built to
            demonstrate React Router and modern React development.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          <div className="bg-white rounded-2xl shadow-lg p-8">

            <h2 className="text-2xl font-bold text-blue-600">
              🎯 Mission
            </h2>

            <p className="mt-4 text-gray-600">
              Help students manage profiles, departments,
              semesters and academic information in one place.
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">

            <h2 className="text-2xl font-bold text-green-600">
              🚀 Vision
            </h2>

            <p className="mt-4 text-gray-600">
              Learn real-world React by building practical systems
              instead of only cloning websites.
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">

            <h2 className="text-2xl font-bold text-purple-600">
              💻 Technology
            </h2>

            <p className="mt-4 text-gray-600">
              React, React Router, Tailwind CSS and modern
              frontend architecture.
            </p>

          </div>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">

          <div className="bg-white rounded-xl p-6 text-center shadow">

            <h2 className="text-4xl font-bold text-blue-600">
              1200+
            </h2>

            <p className="mt-2 text-gray-600">
              Students
            </p>

          </div>

          <div className="bg-white rounded-xl p-6 text-center shadow">

            <h2 className="text-4xl font-bold text-green-600">
              50+
            </h2>

            <p className="mt-2 text-gray-600">
              Teachers
            </p>

          </div>

          <div className="bg-white rounded-xl p-6 text-center shadow">

            <h2 className="text-4xl font-bold text-orange-600">
              15
            </h2>

            <p className="mt-2 text-gray-600">
              Departments
            </p>

          </div>

          <div className="bg-white rounded-xl p-6 text-center shadow">

            <h2 className="text-4xl font-bold text-red-600">
              98%
            </h2>

            <p className="mt-2 text-gray-600">
              Success Rate
            </p>

          </div>

        </div>

      </div>

    </section>
  );
};

export default About;