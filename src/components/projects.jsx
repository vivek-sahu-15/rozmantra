import { useState } from "react";
import {
  Smile,
  Rocket,
  Award,
  Headphones,
  ArrowRight,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

export default function PortfolioSection() {
  const [activeTab, setActiveTab] = useState("All");

  const stats = [
    { icon: Smile, value: "250+", label: "Happy Clients" },
    { icon: Rocket, value: "550+", label: "Projects Completed" },
    { icon: Award, value: "5+", label: "Years of Excellence" },
    { icon: Headphones, value: "24/7", label: "Support Available" },
  ];

  const tabs = [
    "All",
    "Web Development",
    "Mobile Apps",
    "Branding",
    "Video Editing",
  ];

  const projects = [
    {
      category: "Web Development",
      type: "Web Design",
      title: "E-Commerce Website",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600",
    },
    {
      category: "Mobile Apps",
      type: "Mobile App",
      title: "Food Delivery App",
      img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600",
    },
    {
      category: "Branding",
      type: "Branding",
      title: "Brand Identity Design",
      img: "https://images.unsplash.com/photo-1634942537034-2531766767d1?w=600",
    },
    {
      category: "Video Editing",
      type: "Video",
      title: "Promotional Video",
      img: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600",
    },
    {
      category: "Web Development",
      type: "Business Website",
      title: "Corporate Website",
      img: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=600",
    },
    {
      category: "Mobile Apps",
      type: "Android App",
      title: "Fitness Tracker App",
      img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600",
    },
  ];

  const filteredProjects =
    activeTab === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeTab
        );

  return (
    <section className="bg-[#0A061E] py-16 px-4 lg:px-10">
      <div className="max-w-8xl mx-auto">
        {/* Stats */}
        <div className="bg-linear-to-r from-[#1A1233]/50 to-[#0F0A1F]/50 border border-[#A855F7]/10 rounded-2xl p-6 mb-16 max-w-6xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 divide-y lg:divide-y-0 lg:divide-x divide-[#A855F7]/10">
            {stats.map((stat, index) => {
              const Icon = stat.icon;

              return (
                <div
                  key={index}
                  className="flex items-center gap-4 pt-6 lg:pt-0 lg:pl-6 first:pt-0 first:lg:pl-0"
                >
                  <Icon
                    size={32}
                    className="text-[#A855F7]"
                  />

                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      {stat.value}
                    </h3>
                    <p className="text-gray-400 text-sm">
                      {stat.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Header */}
        <p className="text-[#A855F7] text-xs font-semibold tracking-[0.2em] uppercase mb-2 text-center lg:text-left">
          OUR PORTFOLIO
        </p>

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-10">
          <h2 className="text-3xl lg:text-4xl font-bold text-white text-center lg:text-left">
            Our Latest{" "}
            <span className="text-[#A855F7]">
              Projects
            </span>
          </h2>

          <div className="flex flex-wrap justify-center lg:justify-end gap-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeTab === tab
                    ? "bg-[#A855F7] text-white shadow-lg shadow-[#A855F7]/30"
                    : "bg-[#1A1233]/60 text-gray-400 hover:text-white border border-[#A855F7]/10 hover:border-[#A855F7]/30"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* MOBILE CAROUSEL */}
        <div className="block md:hidden">
          <Swiper
            modules={[Autoplay]}
            loop={true}
            speed={4000}
            autoplay={{
              delay: 1,
              disableOnInteraction: false,
              pauseOnMouseEnter: false,
            }}
            allowTouchMove={true}
            spaceBetween={16}
            slidesPerView={1.1}
          >
            {filteredProjects.map((project, index) => (
              <SwiperSlide key={index}>
                <div className="bg-linear-to-b from-[#1A1233]/60 to-[#0F0A1F] border border-[#A855F7]/10 rounded-xl overflow-hidden">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={project.img}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-5 flex items-end justify-between">
                    <div>
                      <p className="text-gray-400 text-xs mb-1">
                        {project.type}
                      </p>

                      <h3 className="text-white font-semibold">
                        {project.title}
                      </h3>
                    </div>

                    <button className="w-9 h-9 rounded-full bg-[#A855F7] flex items-center justify-center text-white">
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* DESKTOP GRID */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className="bg-linear-to-b from-[#1A1233]/60 to-[#0F0A1F] border border-[#A855F7]/10 rounded-xl overflow-hidden group hover:border-[#A855F7]/40 hover:shadow-xl hover:shadow-[#A855F7]/10 transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="p-5 flex items-end justify-between">
                <div>
                  <p className="text-gray-400 text-xs mb-1">
                    {project.type}
                  </p>

                  <h3 className="text-white font-semibold">
                    {project.title}
                  </h3>
                </div>

                <button className="w-9 h-9 rounded-full bg-[#A855F7] flex items-center justify-center text-white">
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}