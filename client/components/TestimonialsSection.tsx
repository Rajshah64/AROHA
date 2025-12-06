"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import female1 from "./image/female1.jpg";
import female2 from "./image/female2.jpg";
import male1 from "./image/male1.jpg";
import male2 from "./image/male2.jpg";
import male3 from "./image/male3.jpg";

const testimonials = [
  {
    name: "John Doe",
    role: "CEO, TechCorp",
    content:
      "This platform has revolutionized how we approach urban planning. The insights are invaluable.",
    avatar: male1,
  },
  {
    name: "Jane Smith",
    role: "CTO, InnovateCo",
    content:
      "The demographic analysis tools have helped us make data-driven decisions with confidence.",
    avatar: female1,
  },
  {
    name: "Mike Johnson",
    role: "Lead Developer, StartupX",
    content:
      "Clean interface, powerful features. This is exactly what modern city planning needs.",
    avatar: male2,
  },
  {
    name: "Emily Brown",
    role: "Product Manager, TechGiant",
    content:
      "The AI-powered insights provide actionable recommendations that save us time and resources.",
    avatar: female2,
  },
  {
    name: "Alex Lee",
    role: "Freelance Developer",
    content:
      "Great platform with intuitive design. Highly recommend for anyone in urban planning.",
    avatar: male3,
  },
];

// Duplicate testimonials for seamless loop
const duplicatedTestimonials = [...testimonials, ...testimonials];

const TestimonialsSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationFrameId: number;
    let scrollAmount = 0;
    const scrollSpeed = 0.3; // Adjust speed here

    const scroll = () => {
      scrollAmount += scrollSpeed;
      scrollContainer.scrollLeft = scrollAmount;

      // Reset scroll position when reaching the end for seamless loop
      if (scrollAmount >= scrollContainer.scrollWidth / 2) {
        scrollAmount = 0;
      }

      animationFrameId = requestAnimationFrame(scroll);
    };

    animationFrameId = requestAnimationFrame(scroll);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <section
      id="testimonials"
      className="py-20 bg-gradient-to-br from-[#FAF8F0] via-[#F5F2E8] to-[#FAF8F0] dark:bg-slate-800 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900 dark:text-gray-100"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          What Our Clients Say
        </motion.h2>
        <motion.p
          className="text-center text-gray-600 dark:text-gray-400 mb-12 text-lg max-w-2xl mx-auto"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          Trusted by urban planners and city administrators worldwide
        </motion.p>

        {/* Scrolling Container */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-hidden scrollbar-hide will-change-scroll"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {duplicatedTestimonials.map((testimonial, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[350px] md:w-[400px] bg-[#FEFEFE] dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-gray-200/60 dark:border-slate-700"
              >
                <div className="flex items-center mb-4">
                  <div className="relative w-12 h-12 mr-4 rounded-full overflow-hidden ring-2 ring-teal-500/20">
                    <Image
                      src={testimonial.avatar || "/placeholder.svg"}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-lg">
                      {testimonial.name}
                    </h3>
                    <p className="text-sm text-teal-600 dark:text-teal-400">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {testimonial.content}
                </p>
              </div>
            ))}
          </div>

          {/* Gradient overlays for fade effect */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#FAF8F0] dark:from-slate-800 to-transparent pointer-events-none z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#FAF8F0] dark:from-slate-800 to-transparent pointer-events-none z-10" />
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default TestimonialsSection;
