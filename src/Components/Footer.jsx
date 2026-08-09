import React from "react";


const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-8 py-10">

        <h2 className="text-2xl font-bold">
          Student Portal
        </h2>

        <p className="text-gray-400 mt-3">
          React Router Training Project.
        </p>

        <div className="border-t border-gray-700 mt-6 pt-6 flex justify-between">

          <p className="text-gray-500">
            © 2026 Student Portal
          </p>

          <p className="text-gray-500">
            Built with React + Tailwind
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;