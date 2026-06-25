import {
    Globe,
    Smartphone,
    Megaphone,
    Palette,
    Video,
    ArrowRight,
} from "lucide-react";

export default function ServicePage() {
    const services = [
        {
            icon: Globe,
            title: "Website Development",
            description:
                "We create modern, responsive, SEO-friendly websites that help businesses attract visitors and convert them into customers.",
            benefits: [
                "Responsive Design",
                "SEO Optimized",
                "Fast Loading Speed",
                "Secure & Scalable",
            ],
            process: [
                "Requirement Analysis",
                "UI/UX Design",
                "Development",
                "Testing & Launch",
            ],
        },
        {
            icon: Smartphone,
            title: "Mobile App Development",
            description:
                "Custom Android & iOS applications designed to provide seamless user experiences and business growth.",
            benefits: [
                "Cross Platform Support",
                "High Performance",
                "User-Friendly UI",
                "Secure Applications",
            ],
            process: [
                "Planning",
                "Design",
                "Development",
                "Testing",
                "Deployment",
            ],
        },
        {
            icon: Megaphone,
            title: "Digital Marketing",
            description:
                "Boost your online presence through SEO, Social Media Marketing, Google Ads, and content strategies.",
            benefits: [
                "More Website Traffic",
                "Higher Brand Visibility",
                "Lead Generation",
                "Increased Sales",
            ],
            process: [
                "Market Research",
                "Strategy Planning",
                "Campaign Execution",
                "Performance Tracking",
            ],
        },
        {
            icon: Palette,
            title: "Graphic Designing & Branding",
            description:
                "Creative visual designs and branding solutions that make your business stand out from competitors.",
            benefits: [
                "Professional Brand Identity",
                "Creative Designs",
                "Improved Recognition",
                "Consistent Branding",
            ],
            process: [
                "Research",
                "Concept Creation",
                "Design Development",
                "Final Delivery",
            ],
        },
        {
            icon: Video,
            title: "Video Editing & Motion Graphics",
            description:
                "Professional video editing and motion graphics that captivate audiences and communicate your message effectively.",
            benefits: [
                "Engaging Content",
                "Better Audience Retention",
                "Professional Quality",
                "Social Media Ready",
            ],
            process: [
                "Content Collection",
                "Editing",
                "Motion Graphics",
                "Final Export",
            ],
        },
    ];

    return (
        <section className="bg-[#0A0A1B] py-20 px-6">
            <div className="max-w-7xl mx-auto">
                {/* Heading */}
                <div className="text-center mb-16">
                    <p className="text-[#A855F7] uppercase tracking-widest font-semibold">
                        Our Services
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
                        What We <span className="text-[#A855F7]">Offer</span>
                    </h2>
                </div>

                {/* Services */}
                <div className="space-y-10">
                    {services.map((service, index) => {
                        const Icon = service.icon;

                        return (
                            <div
                                key={index}
                                className="bg-linear-to-br from-[#151528] to-[#0F0F1E] border border-[#A855F7]/20 rounded-3xl p-8 hover:border-[#A855F7]/50 transition-all duration-500"
                            >
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-16 h-16 rounded-xl bg-[#A855F7]/10 flex items-center justify-center">
                                        <Icon className="text-[#A855F7]" size={32} />
                                    </div>

                                    <h3 className="text-2xl md:text-3xl font-bold text-white">
                                        {service.title}
                                    </h3>
                                </div>

                                {/* Description */}
                                <div className="mb-8">
                                    <h4 className="text-[#A855F7] font-semibold text-lg mb-2">
                                        Description
                                    </h4>
                                    <p className="text-gray-300 leading-relaxed">
                                        {service.description}
                                    </p>
                                </div>

                                {/* Benefits */}
                                <div className="mb-8">
                                    <h4 className="text-[#A855F7] font-semibold text-lg mb-3">
                                        Benefits
                                    </h4>

                                    <div className="grid md:grid-cols-2 gap-3">
                                        {service.benefits.map((benefit, i) => (
                                            <div
                                                key={i}
                                                className="bg-white/5 border border-white/10 rounded-xl p-3 text-gray-300"
                                            >
                                                ✓ {benefit}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Process */}
                                <div className="mb-8">
                                    <h4 className="text-[#A855F7] font-semibold text-lg mb-3">
                                        Process
                                    </h4>

                                    <div className="flex flex-wrap gap-3">
                                        {service.process.map((step, i) => (
                                            <div
                                                key={i}
                                                className="flex items-center gap-2 bg-[#A855F7]/10 text-white px-4 py-2 rounded-full"
                                            >
                                                <span className="w-6 h-6 rounded-full bg-[#A855F7] text-xs flex items-center justify-center">
                                                    {i + 1}
                                                </span>
                                                {step}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* CTA */}
                                <button className="flex items-center gap-2 bg-[#A855F7] hover:bg-[#9333EA] text-white px-6 py-3 rounded-xl transition-all duration-300">
                                    Get Started
                                    <ArrowRight size={18} />
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}