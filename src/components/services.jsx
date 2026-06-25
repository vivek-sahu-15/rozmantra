import {
  Code2,
  Smartphone,
  Megaphone,
  Palette,
  Video,
  PenTool,
  ArrowRight,
} from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      icon: Code2,
      title: "Website Development",
      description:
        "Fast, responsive and SEO-friendly websites tailored to your business goals.",
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description:
        "Custom Android & iOS apps designed for performance and user engagement.",
    },
    {
      icon: Megaphone,
      title: "Digital Marketing",
      description:
        "Grow your brand with SEO, Google Ads, Social Media Marketing and more.",
    },
    {
      icon: Palette,
      title: "Graphic Design",
      description:
        "Creative designs for social media, ads, branding and marketing campaigns.",
    },
    {
      icon: PenTool,
      title: "Branding & Identity",
      description:
        "Build a memorable brand with impactful visual identity and strategy.",
    },
    {
      icon: Video,
      title: "Video Editing",
      description:
        "Professional reels, promotional videos and motion graphics for your brand.",
    },
  ];

  return (
    <section className="bg-[#0A061E] py-20 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-[#A855F7] uppercase tracking-[0.25em] text-sm font-semibold mb-3">
            Our Services
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Solutions That Help
            <span className="text-[#A855F7]"> Businesses Grow</span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto">
            From development to marketing, RozMantra provides complete
            digital solutions to help startups and businesses succeed online.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="
                  group
                  bg-gradient-to-b
                  from-[#1A1233]/70
                  to-[#0F0A1F]
                  border
                  border-[#A855F7]/10
                  rounded-2xl
                  p-7
                  hover:border-[#A855F7]/40
                  hover:-translate-y-2
                  hover:shadow-xl
                  hover:shadow-[#A855F7]/10
                  transition-all
                  duration-300
                "
              >
                <div
                  className="
                    w-14
                    h-14
                    rounded-xl
                    bg-[#A855F7]/10
                    flex
                    items-center
                    justify-center
                    mb-5
                  "
                >
                  <Icon
                    size={28}
                    className="text-[#A855F7]"
                    strokeWidth={1.8}
                  />
                </div>

                <h3 className="text-white text-xl font-semibold mb-3">
                  {service.title}
                </h3>

                <p className="text-gray-400 leading-relaxed mb-5">
                  {service.description}
                </p>

                <button className="text-[#A855F7] font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                  Learn More
                  <ArrowRight size={16} />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
