import React from "react";
import { FaArrowRight } from "react-icons/fa";

const GetInTouch = () => {
  return (
    <section className="w-11/12 mx-auto px-6 my-8 py-16 bg-blue-600 rounded-2xl text-center text-white">
      <h2 className="text-3xl font-bold mb-4">Get In Touch</h2>
      <p className="text-lg mb-8">
        Contact us now to enquire our plumbing services, whether you have a
        commercial project that requires support, or a domestic plumbing task
        that needs the attention of a trusted professional.
      </p>
      <button className="bg-white text-blue-600 cursor-pointer font-semibold px-6 py-3 rounded-md shadow hover:bg-gray-100 transition flex items-center gap-2 mx-auto">
        Book a Professional Plumber
        <span>
          <FaArrowRight />
        </span>
      </button>
    </section>
  );
};

export default GetInTouch;
