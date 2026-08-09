import React from "react";

const Contact = () => {
  return (
    <section to = "/contact" className="bg-gray-50 min-h-screen py-16">

      <div className="max-w-6xl mx-auto px-8">

        <div className="text-center mb-12">

          <h1 className="text-5xl font-bold text-gray-800">
            Contact Us
          </h1>

          <p className="mt-4 text-gray-600">
            We'd love to hear from you.
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-10">

          <div className="bg-white rounded-2xl shadow-lg p-8">

            <h2 className="text-2xl font-bold mb-8">
              Contact Information
            </h2>

            <div className="space-y-6">

              <div>
                <h3 className="font-semibold text-blue-600">
                  📍 Address
                </h3>

                <p className="text-gray-600">
                  CUST Campus, Islamabad
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-blue-600">
                  📞 Phone
                </h3>

                <p className="text-gray-600">
                  +92 300 1234567
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-blue-600">
                  📧 Email
                </h3>

                <p className="text-gray-600">
                  contact@campushub.com
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-blue-600">
                  🕒 Office Hours
                </h3>

                <p className="text-gray-600">
                  Monday - Friday
                </p>

                <p className="text-gray-600">
                  9:00 AM - 5:00 PM
                </p>

              </div>

            </div>

          </div>

          <form className="bg-white rounded-2xl shadow-lg p-8">

            <div className="mb-5">

              <label className="block mb-2 font-medium">
                Full Name
              </label>

              <input
                type="text"
                className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />

            </div>

            <div className="mb-5">

              <label className="block mb-2 font-medium">
                Email
              </label>

              <input
                type="email"
                className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />

            </div>

            <div className="mb-5">

              <label className="block mb-2 font-medium">
                Message
              </label>

              <textarea
                rows="6"
                className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>

            </div>

            <button
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg transition"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>

    </section>
  );
};

export default Contact;