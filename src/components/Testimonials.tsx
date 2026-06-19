import React, { useState } from "react";
import { Testimonial } from "../types";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 bg-fafbfc border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-2">
          <div className="inline-block px-3 py-1 bg-[#0A192F] text-[#D4AF37] text-[10px] font-bold tracking-widest uppercase mb-4 shadow">
            Client Feedbacks
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-blue-dark">
            What Our Valued Clients Convey
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Read real feedback from local Peshawar professors, overseas British-Pakistani investors, and local landlords who trust us.
          </p>
        </div>

        {/* Desktop View: Grid of all 3 reviews */}
        <div className="hidden lg:grid grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((test) => (
            <div
              key={test.id}
              className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm flex flex-col justify-between relative group"
            >
              <div className="absolute top-6 right-8 text-brand-gold-medium/15 pointer-events-none">
                <Quote size={48} />
              </div>

              <div className="space-y-4">
                {/* 5-Star Rating */}
                <div className="flex text-brand-gold-medium">
                  {Array.from({ length: test.rating }).map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>

                <p className="text-gray-600 font-medium italic text-sm leading-relaxed relative z-10">
                  &ldquo;{test.comment}&rdquo;
                </p>
              </div>

              {/* Author Row */}
              <div className="flex items-center gap-4.5 pt-6 mt-6 border-t border-gray-50">
                <div className="h-12 w-12 rounded-full overflow-hidden border border-brand-gold-medium/20 bg-gray-100 flex-shrink-0">
                  <img
                    src={test.avatar}
                    alt={test.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-display font-bold text-brand-blue-dark text-sm">
                    {test.name}
                  </h4>
                  <p className="text-[11px] text-gray-400 font-semibold uppercase font-mono mt-0.5 leading-none">
                    {test.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View: Dynamic togglable carousel card */}
        <div className="block lg:hidden max-w-xl mx-auto relative px-1 bg-white rounded-3xl border border-gray-100 shadow-md p-6 sm:p-8">
          <div className="absolute top-4 right-6 text-brand-gold-medium/15">
            <Quote size={40} />
          </div>

          <div className="space-y-5">
            {/* Stars */}
            <div className="flex text-brand-gold-medium">
              {Array.from({ length: testimonials[currentIndex].rating }).map((_, i) => (
                <Star key={i} size={15} fill="currentColor" />
              ))}
            </div>

            <p className="text-gray-600 font-medium italic text-sm leading-relaxed sm:text-base">
              &ldquo;{testimonials[currentIndex].comment}&rdquo;
            </p>

            {/* Author */}
            <div className="flex items-center gap-3.5 pt-5 border-t border-gray-100">
              <div className="h-10 w-10 rounded-full overflow-hidden bg-gray-100">
                <img
                  src={testimonials[currentIndex].avatar}
                  alt={testimonials[currentIndex].name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-display font-bold text-brand-blue-dark text-sm leading-tight">
                  {testimonials[currentIndex].name}
                </h4>
                <p className="text-[10px] text-gray-400 font-mono">
                  {testimonials[currentIndex].role}
                </p>
              </div>
            </div>

            {/* Carousel navigation buttons */}
            <div className="flex items-center justify-between pt-4">
              <span className="text-xs font-mono font-bold text-gray-400">
                {currentIndex + 1} / {testimonials.length}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={prevTestimonial}
                  className="bg-brand-blue-dark/5 p-2 rounded-lg text-brand-blue-dark hover:bg-brand-blue-dark hover:text-white transition-colors"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="bg-brand-blue-dark/5 p-2 rounded-lg text-brand-blue-dark hover:bg-brand-blue-dark hover:text-white transition-colors"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
