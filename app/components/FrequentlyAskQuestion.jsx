"use client";
import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const faqs = [
  {
    question: "Do plumbers deal with heating?",
    answer:
      "Some of our local plumbers are also gas registered and experienced working on heating systems, bathrooms and kitchens.",
  },
  {
    question: "Do you charge a call out fee?",
    answer:
      "It depends on the service type and time of day. Please contact us for detailed pricing.",
  },
  {
    question: "How quickly can your company send out an engineer?",
    answer:
      "We aim to send an engineer within 1–2 hours depending on your location and availability.",
  },
  {
    question: "What should I do if I get a water leak?",
    answer:
      "Turn off your water supply immediately and call our emergency helpline for urgent assistance.",
  },
];

const FrequentlyAskQuestion = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-2xl px-4 mx-auto mt-10 space-y-2">
      <h2 className="lg:text-4xl md:text-3xl font-bold text-2xl text-center px-2 py-4">
        Frequently asked questions
      </h2>
      {faqs.map((faq, index) => (
        <div
          key={index}
          className="border-b border-gray-200 py-3 cursor-pointer"
        >
          <div
            onClick={() => toggle(index)}
            className="flex justify-between font-semibold items-center text-xl text-[#1B1743]"
          >
            {faq.question}
            <span className="text-sm">
              {openIndex === index ? <FaChevronUp /> : <FaChevronDown />}
            </span>
          </div>
          {openIndex === index && (
            <p className="mt-2 text-[#2A2F32]">{faq.answer}</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default FrequentlyAskQuestion;
