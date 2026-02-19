import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const testimonials = [
    {
      name: 'Dr. Sarah Mitchell',
      role: 'Clinic Director',
      image: 'https://images.pexels.com/photos/33871730/pexels-photo-33871730.jpeg',
      text: 'Smart Edge transformed our patient booking system completely. The automation has saved us countless hours and improved patient satisfaction dramatically.'
    },
    {
      name: 'James Carter',
      role: 'Legal Consultant',
      image: 'https://images.unsplash.com/photo-1762522927402-f390672558d8',
      text: 'Professional, fast, and technically brilliant. They delivered our case management system ahead of schedule and it exceeded all expectations. Highly recommended!'
    },
    {
      name: 'Michael Chen',
      role: 'SaaS Founder',
      image: 'https://images.unsplash.com/photo-1762522926157-bcc04bf0b10a',
      text: 'Their automation tools saved us 20 hours a week. The ROI was immediate. Smart Edge truly understands how to leverage technology for business growth.'
    }
  ];

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  const paginate = (newDirection) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = testimonials.length - 1;
      if (nextIndex >= testimonials.length) nextIndex = 0;
      return nextIndex;
    });
  };

  useEffect(() => {
    const timer = setInterval(() => {
      paginate(1);
    }, 5000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-gradient-to-b from-[#0F172A] to-[#0B1120] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 font-semibold text-sm uppercase tracking-widest">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6 font-['Outfit']">
            What Our Clients Say
          </h2>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Don't just take our word for it—hear from the businesses we've helped transform.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <div className="relative h-[400px] md:h-[350px] overflow-hidden">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 }
                }}
                className="absolute inset-0"
              >
                <div className="backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 rounded-2xl p-8 md:p-12 h-full flex flex-col justify-between">
                  <div>
                    <Quote className="text-cyan-400 mb-6" size={48} />
                    <p className="text-slate-200 text-lg md:text-xl leading-relaxed mb-8">
                      "{testimonials[currentIndex].text}"
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <img
                      src={testimonials[currentIndex].image}
                      alt={testimonials[currentIndex].name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-cyan-500"
                    />
                    <div>
                      <h4 className="text-white font-semibold text-lg font-['Outfit']">
                        {testimonials[currentIndex].name}
                      </h4>
                      <p className="text-slate-400 text-sm">
                        {testimonials[currentIndex].role}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center items-center space-x-4 mt-8">
            <button
              onClick={() => paginate(-1)}
              className="w-12 h-12 rounded-full bg-slate-800 hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-500 flex items-center justify-center text-white transition-all duration-200 hover:scale-110"
              data-testid="testimonial-prev-button"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={24} />
            </button>

            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1);
                    setCurrentIndex(index);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'w-8 bg-gradient-to-r from-blue-500 to-cyan-500'
                      : 'w-2 bg-slate-600 hover:bg-slate-500'
                  }`}
                  data-testid={`testimonial-dot-${index}`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => paginate(1)}
              className="w-12 h-12 rounded-full bg-slate-800 hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-500 flex items-center justify-center text-white transition-all duration-200 hover:scale-110"
              data-testid="testimonial-next-button"
              aria-label="Next testimonial"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;