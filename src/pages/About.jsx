import { useEffect, useState } from "react";
import {
    Target,
    Eye,
    Heart,
    Users,
    Rocket,
    ShieldCheck,
} from "lucide-react";

/* 🎠 Team Carousel Component */
function TeamCarousel({ team }) {
    const [index, setIndex] = useState(0);

    // auto slide
    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % team.length);
        }, 3000);

        return () => clearInterval(interval);
    }, [team.length]);

    return (
        <div className="relative overflow-hidden">

            {/* Slides */}
            <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{
                    transform: `translateX(-${index * 100}%)`,
                }}
            >
                {team.map((member, i) => (
                    <div
                        key={i}
                        className="min-w-full flex justify-center"
                    >
                        <div className="bg-[#14142A] rounded-2xl overflow-hidden border border-[#A855F7]/20 w-[300px] md:w-[350px]">
                            <img
                                src={member.image}
                                alt={member.name}
                                className="w-full h-72 object-cover"
                            />

                            <div className="p-6 text-center">
                                <h4 className="text-xl font-semibold">
                                    {member.name}
                                </h4>
                                <p className="text-[#A855F7] mt-2">
                                    {member.role}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Dots */}
            <div className="flex justify-center mt-6 gap-2">
                {team.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setIndex(i)}
                        className={`h-2 rounded-full transition-all ${
                            i === index
                                ? "bg-[#A855F7] w-6"
                                : "bg-gray-500 w-2"
                        }`}
                    />
                ))}
            </div>
        </div>
    );
}

/* 🏢 MAIN COMPONENT */
export default function About() {
    const values = [
        {
            icon: Rocket,
            title: "Innovation",
            desc: "We continuously explore new technologies and creative ideas to deliver exceptional digital solutions.",
        },
        {
            icon: ShieldCheck,
            title: "Integrity",
            desc: "Transparency, honesty, and trust are the foundation of every project we undertake.",
        },
        {
            icon: Heart,
            title: "Customer Focus",
            desc: "Our clients' success is our priority, and we strive to exceed expectations every time.",
        },
    ];

    const team = [
        {
            name: "John Doe",
            role: "Founder & CEO",
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400",
        },
        {
            name: "Sarah Smith",
            role: "Creative Director",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
        },
        {
            name: "Michael Johnson",
            role: "Lead Developer",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
        },
    ];

    return (
        <section className="bg-[#0A0A1B] text-white py-20">
            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}
                <div className="text-center mb-20">
                    <p className="text-[#A855F7] uppercase tracking-widest text-sm font-semibold">
                        About Us
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold mt-3">
                        Building Digital Experiences That Matter
                    </h2>
                </div>

                {/* Company Story */}
                <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
                    <div>
                        <img
                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200"
                            alt="Company"
                            className="rounded-2xl shadow-xl"
                        />
                    </div>

                    <div>
                        <h3 className="text-3xl font-bold mb-6 text-[#A855F7]">
                            Our Story
                        </h3>

                        <p className="text-gray-300 leading-8 mb-4">
                            Founded with a passion for innovation and technology,
                            our company helps businesses transform ideas into impactful digital products.
                        </p>

                        <p className="text-gray-300 leading-8">
                            Over the years, we have partnered with startups,
                            growing brands, and enterprises.
                        </p>
                    </div>
                </div>

                {/* Mission & Vision */}
                <div className="grid md:grid-cols-2 gap-8 mb-24">
                    <div className="bg-[#14142A] p-8 rounded-2xl border border-[#A855F7]/20">
                        <Target className="text-[#A855F7] mb-4" size={40} />
                        <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                        <p className="text-gray-300 leading-7">
                            To empower businesses through innovative technology solutions...
                        </p>
                    </div>

                    <div className="bg-[#14142A] p-8 rounded-2xl border border-[#A855F7]/20">
                        <Eye className="text-[#A855F7] mb-4" size={40} />
                        <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                        <p className="text-gray-300 leading-7">
                            To become a globally trusted digital solutions company...
                        </p>
                    </div>
                </div>

                {/* Values */}
                <div className="mb-24">
                    <div className="text-center mb-12">
                        <h3 className="text-4xl font-bold">
                            Our <span className="text-[#A855F7]">Core Values</span>
                        </h3>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {values.map((value, index) => {
                            const Icon = value.icon;
                            return (
                                <div
                                    key={index}
                                    className="bg-[#14142A] p-8 rounded-2xl border border-[#A855F7]/20"
                                >
                                    <Icon size={40} className="text-[#A855F7] mb-4" />
                                    <h4 className="text-xl font-semibold mb-3">
                                        {value.title}
                                    </h4>
                                    <p className="text-gray-400 leading-7">
                                        {value.desc}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Team Section (CAROUSEL) */}
                <div>
                    <div className="text-center mb-12">
                        <h3 className="text-4xl font-bold">
                            Meet Our <span className="text-[#A855F7]">Team</span>
                        </h3>
                    </div>

                    <TeamCarousel team={team} />
                </div>

                {/* Stats */}
                <div className="mt-24 bg-[#14142A] rounded-2xl p-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <h3 className="text-4xl font-bold text-[#A855F7]">150+</h3>
                            <p className="text-gray-400 mt-2">Projects</p>
                        </div>

                        <div>
                            <h3 className="text-4xl font-bold text-[#A855F7]">100+</h3>
                            <p className="text-gray-400 mt-2">Clients</p>
                        </div>

                        <div>
                            <h3 className="text-4xl font-bold text-[#A855F7]">5+</h3>
                            <p className="text-gray-400 mt-2">Years Experience</p>
                        </div>

                        <div>
                            <h3 className="text-4xl font-bold text-[#A855F7]">24/7</h3>
                            <p className="text-gray-400 mt-2">Support</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}