import React from "react";
import { Link } from "react-router-dom";

const Home = () => {

  return (
    <section to = "/" className="bg-gray-50 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-6xl font-extrabold text-gray-800 leading-tight">
            Welcome to
            <span className="text-blue-600">
              {" "}Student Portal
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-600">
            Manage students, view profiles, and learn React Router
            by building a real application instead of another UI clone.
          </p>

          <div className="mt-8 flex gap-4">

            <Link
              to="/students"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              View Students
            </Link>

            <Link
              to="/about"
              className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition"
            >
              Learn More
            </Link>

          </div>

        </div>

        <div>

          <div className="bg-white rounded-2xl shadow-xl p-8">

            <div className="grid grid-cols-2 gap-5">

              <div className="bg-blue-100 rounded-xl p-6">
                <h3 className="text-3xl font-bold text-blue-700">
                  1200+
                </h3>
                <p className="text-gray-700 mt-2">
                  Students
                </p>
              </div>

              <div className="bg-green-100 rounded-xl p-6">
                <h3 className="text-3xl font-bold text-green-700">
                  50+
                </h3>
                <p className="text-gray-700 mt-2">
                  Teachers
                </p>
              </div>

              <div className="bg-yellow-100 rounded-xl p-6">
                <h3 className="text-3xl font-bold text-yellow-700">
                  15
                </h3>
                <p className="text-gray-700 mt-2">
                  Departments
                </p>
              </div>

              <div className="bg-red-100 rounded-xl p-6">
                <h3 className="text-3xl font-bold text-red-700">
                  98%
                </h3>
                <p className="text-gray-700 mt-2">
                  Success Rate
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Home;