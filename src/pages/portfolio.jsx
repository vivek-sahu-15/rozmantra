import { useState } from "react";
import {
  Globe,
  Palette,
  Video,
  Megaphone,
  ExternalLink,
} from "lucide-react";

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Web", "Design", "Video", "Marketing"];

  const projects = [
    {
      title: "E-Commerce Website",
      category: "Web",
      image:
        "https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg?auto=compress&cs=tinysrgb&w=1200",
      desc: "Modern online shopping platform with secure payments.",
      icon: Globe,
    },
    {
      title: "Corporate Website",
      category: "Web",
      image:
        "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=1200",
      desc: "Professional business website with responsive design.",
      icon: Globe,
    },
    {
      title: "Brand Identity Design",
      category: "Design",
      image:
        "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1200",
      desc: "Creative logo, branding and visual identity package.",
      icon: Palette,
    },
    {
      title: "UI/UX Design",
      category: "Design",
      image:
        "https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg?auto=compress&cs=tinysrgb&w=1200",
      desc: "Modern user interface and experience design.",
      icon: Palette,
    },
    {
      title: "Motion Graphics Video",
      category: "Video",
      image:
        "https://images.pexels.com/photos/3379942/pexels-photo-3379942.jpeg?auto=compress&cs=tinysrgb&w=1200",
      desc: "Animated promotional motion graphics project.",
      icon: Video,
    },
    {
      title: "Commercial Video Ad",
      category: "Video",
      image:
        "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200",
      desc: "Professional video editing and advertisement.",
      icon: Video,
    },
    {
      title: "Social Media Marketing",
      category: "Marketing",
      image:
        "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=1200",
      desc: "Instagram & Facebook growth campaign.",
      icon: Megaphone,
    },
    {
      title: "Google Ads Campaign",
      category: "Marketing",
      image:
        "https://images.pexels.com/photos/905163/pexels-photo-905163.jpeg?auto=compress&cs=tinysrgb&w=1200",
      desc: "High-converting PPC and advertising campaign.",
      icon: Megaphone,
    },
  ];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section className="bg-[#0A0A1B] py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-[#A855F7] uppercase tracking-[4px] font-semibold">
            PORTFOLIO
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            Our Latest{" "}
            <span className="text-[#A855F7]">Projects</span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Explore our portfolio showcasing websites, branding,
            marketing campaigns, and video editing projects.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full transition-all duration-300 font-medium ${
                activeCategory === category
                  ? "bg-[#A855F7] text-white shadow-lg shadow-[#A855F7]/40"
                  : "bg-white/5 text-gray-300 border border-white/10 hover:border-[#A855F7]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => {
            const Icon = project.icon;

            return (
              <div
                key={index}
                className="group bg-[#121225] rounded-3xl overflow-hidden border border-white/10 hover:border-[#A855F7]/50 transition-all duration-500 hover:-translate-y-2"
              >
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center">
                    <button className="bg-[#A855F7] p-4 rounded-full hover:scale-110 transition">
                      <ExternalLink
                        size={20}
                        className="text-white"
                      />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Icon
                      size={22}
                      className="text-[#A855F7]"
                    />
                    <span className="text-[#A855F7] text-sm">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-white text-xl font-semibold mb-3">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed">
                    {project.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <button className="bg-[#A855F7] hover:bg-[#9333EA] text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
}