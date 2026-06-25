import { useState } from 'react';
import hero from  "../assets/logoRM.png";

import { Star, Quote, ChevronLeft, ChevronRight, Lightbulb, Rocket, Code, CheckCircle, Users, Send, Calendar, MessageCircle, MapPin, Phone, Mail, Globe } from 'lucide-react';
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin, FaYoutube } from "react-icons/fa";
export default function TestimonialsFooter() {
    const [currentSlide, setCurrentSlide] = useState(1);

    const testimonials = [
        {
            name: "Rohit Sharma",
            role: "Founder, TechWings",
            img: "https://i.pravatar.cc/100?img=12",
            text: "RozMantra is amazing! They built our website and boosted our online presence. Highly professional and reliable team."
        },
        {
            name: "Priya Mehta",
            role: "CEO, StyleCraft",
            img: "https://i.pravatar.cc/100?img=47",
            text: "The branding and marketing strategy by RozMantra took our business to the next level. Highly recommended!"
        },
        {
            name: "Aman Verma",
            role: "Marketing Head, FitLife",
            img: "https://i.pravatar.cc/100?img=33",
            text: "Great experience working with RozMantra. Their creative videos and ad campaigns generated great results."
        }
    ];

    const process = [
        { icon: Lightbulb, step: "Step 01", title: "Discover", desc: "Understanding your requirements." },
        { icon: Rocket, step: "Step 02", title: "Plan & Strategy", desc: "Research and create the best strategy." },
        { icon: Code, step: "Step 03", title: "Design & Develop", desc: "Designing and building with perfection." },
        { icon: CheckCircle, step: "Step 04", title: "Test & Deliver", desc: "Testing and delivering high quality products." },
        { icon: Users, step: "Step 05", title: "Support", desc: "24/7 support for our valuable clients." },
    ];

    const nextSlide = () => setCurrentSlide((prev) => prev === 2 ? 0 : prev + 1);
    const prevSlide = () => setCurrentSlide((prev) => prev === 0 ? 2 : prev - 1);

    return (
        <div className="bg-[#0A061E] text-white">
            {/* Testimonials Section */}
            <section className="py-12 md:py-16 px-4 overflow-hidden">
  <div className="max-w-8xl mx-auto p-4">
    <p className="text-[#A855F7] text-xs font-semibold tracking-[0.2em] uppercase mb-2">
      TESTIMONIALS
    </p>

    <h2 className="text-3xl lg:text-4xl font-bold mb-10">
      What Our <span className="text-[#A855F7]">Clients Say</span>
    </h2>

    <div className="relative">
      {/* Mobile Carousel */}
      <div className="block md:hidden">
        <div className="bg-linear-to-b from-[#1A1233]/60 to-[#0F0A1F] border border-[#A855F7] rounded-2xl p-5">
          <Quote size={28} className="text-[#A855F7] mb-3" />

          <div className="flex gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className="fill-yellow-400 text-yellow-400"
              />
            ))}
          </div>

          <p className="text-gray-300 text-sm mb-5 leading-relaxed">
            {testimonials[currentSlide].text}
          </p>

          <div className="flex items-center gap-3">
            <img
              src={testimonials[currentSlide].img}
              alt={testimonials[currentSlide].name}
              className="w-12 h-12 rounded-full object-cover"
            />

            <div>
              <h4 className="font-semibold text-white text-sm">
                {testimonials[currentSlide].name}
              </h4>

              <p className="text-gray-400 text-xs">
                {testimonials[currentSlide].role}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop */}
      <div className="hidden md:grid md:grid-cols-3 gap-5">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className={`bg-linear-to-b from-[#1A1233]/60 to-[#0F0A1F] border rounded-2xl p-6 transition-all duration-300 ${
              index === currentSlide
                ? "border-[#A855F7] shadow-lg shadow-[#A855F7]/20 scale-105"
                : "border-[#A855F7]/10 opacity-60"
            }`}
          >
            <Quote size={28} className="text-[#A855F7] mb-3" />

            <div className="flex gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className="fill-yellow-400 text-yellow-400"
                />
              ))}
            </div>

            <p className="text-gray-300 text-sm mb-5 leading-relaxed">
              {testimonial.text}
            </p>

            <div className="flex items-center gap-3">
              <img
                src={testimonial.img}
                alt={testimonial.name}
                className="w-12 h-12 rounded-full object-cover"
              />

              <div>
                <h4 className="font-semibold text-white text-sm">
                  {testimonial.name}
                </h4>

                <p className="text-gray-400 text-xs">
                  {testimonial.role}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-2 top-1/2 -translate-y-1/2 md:left-0 md:-translate-x-4 w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#1A1233] border border-[#A855F7]/30 flex items-center justify-center hover:bg-[#A855F7] transition-all"
      >
        <ChevronLeft size={18} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-2 top-1/2 -translate-y-1/2 md:right-0 md:translate-x-4 w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#1A1233] border border-[#A855F7]/30 flex items-center justify-center hover:bg-[#A855F7] transition-all"
      >
        <ChevronRight size={18} />
      </button>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-8">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "bg-[#A855F7] w-6"
                : "bg-gray-600 w-2"
            }`}
          />
        ))}
      </div>
    </div>
  </div>
</section>

            {/* Process Section */}
            <section className="py-16 px-4">
                <div className="max-w-8xl mx-auto px-4">
                    <p className="text-[#A855F7] text-xs font-semibold tracking-[0.2em] uppercase mb-2">
                        HOW WE WORK
                    </p>
                    <h2 className="text-3xl lg:text-4xl font-bold mb-12">
                        Our <span className="text-[#A855F7]">Simple Process</span>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative">
                        {/* Connecting Line */}
                        <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-[#A855F7]/30 to-transparent"></div>

                        {process.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <div key={index} className="text-center relative">
                                    <div className="w-16 h-16 rounded-full bg-[#1A1233] border-2 border-[#A855F7]/30 flex items-center justify-center mx-auto mb-4 hover:border-[#A855F7] hover:shadow-lg hover:shadow-[#A855F7]/20 transition-all duration-300 relative z-10">
                                        <Icon size={28} className="text-[#A855F7]" />
                                    </div>
                                    <p className="text-[#A855F7] text-xs font-semibold mb-1">{item.step}</p>
                                    <h3 className="text-white font-bold mb-2">{item.title}</h3>
                                    <p className="text-gray-400 text-sm">{item.desc}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-8 px-4">
                <div className="max-w-8xl mx-auto px-4">
                    <div className="bg-linear-to-r from-[#8d3bd9] to-[#561fb6] rounded-2xl p-8 lg:p-10 flex flex-wrap items-center justify-between gap-6">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
                                <Send size={24} className="text-white" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-1">
                                    Ready to Grow Your Business?
                                </h3>
                                <p className="text-white/80 text-sm">
                                    Let's discuss how we can help you achieve your goals.
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <button className="px-6 py-3 rounded-lg bg-white/10 border border-white/30 text-white font-medium flex items-center gap-2 hover:bg-white/20 transition-all duration-300">
                                <Calendar size={18} /> Schedule a Call
                            </button>
                            <button className="px-6 py-3 rounded-lg bg-white/10 border border-white/30 text-white font-medium flex items-center gap-2 hover:bg-white/20 transition-all duration-300">
                                <MessageCircle size={18} /> WhatsApp Us
                            </button>
                        </div>
                    </div>
                </div>
            </section>

           
        </div>
    );
}