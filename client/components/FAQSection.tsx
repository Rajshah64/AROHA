"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "What makes this platform unique?",
    answer:
      "Our platform combines cutting-edge technology with an intuitive user interface, providing comprehensive smart city analytics specifically designed for Mumbai and surrounding regions. We offer real-time data, AI-powered insights, and predictive analytics all in one place.",
  },
  {
    question: "Is there a free trial available?",
    answer:
      "Yes, we offer a 14-day free trial for all new users. You can explore all features during this period with no commitment. Simply sign up to get started.",
  },
  {
    question: "How does the pricing work?",
    answer:
      "We have flexible pricing plans tailored to different needs. Our plans are based on the number of users and projects, with options for both small teams and large enterprises. Contact us for custom pricing.",
  },
  {
    question: "What kind of support do you offer?",
    answer:
      "We provide 24/7 customer support through chat, email, and phone. Our dedicated support team is always ready to assist you with any questions or issues you may encounter.",
  },
];

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 dark:border-slate-700 py-4">
      <button
        className="flex justify-between items-center w-full text-left group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-semibold text-gray-900 dark:text-gray-100 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors pr-4">
          {question}
        </span>
        <div className="flex-shrink-0 text-teal-600 dark:text-teal-400">
          {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-3 text-gray-600 dark:text-gray-400 leading-relaxed"
          >
            {answer}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQSection = () => {
  return (
    <section id="faq" className="py-20 bg-gradient-to-br from-[#FAF8F0] via-[#F5F2E8] to-[#FAF8F0] dark:bg-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900 dark:text-gray-100"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Frequently Asked Questions
        </motion.h2>
        <motion.p
          className="text-center text-gray-600 dark:text-gray-400 mb-12 text-lg"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          Everything you need to know about अroha
        </motion.p>
        <div className="bg-[#FEFEFE] dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200/60 dark:border-slate-700 p-6 md:p-8">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
