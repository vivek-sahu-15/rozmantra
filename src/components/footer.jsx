
import { useState } from "react";
import hero from "../assets/logoRM.png";
import { Link } from "react-router-dom";

import {
    MessageCircle,
    MapPin,
    Phone,
    Mail,
    Globe,
} from "lucide-react";

import {
    FaFacebook,
    FaInstagram,
    FaLinkedin,
    FaYoutube,
} from "react-icons/fa";

export default function Footer() {
    const [currentSlide] = useState(1);

    return (
        <div className="bg-[#0A061E] text-white">

            {/* FOOTER */}
            <footer className="bg-[#0A061E] border-t border-[#A855F7]/10 py-12 px-4">
                <div className="max-w-8xl mx-auto px-4">

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">

                        {/* Logo Column */}
                        <div>
                            <img src={hero} alt="hero" className="h-26 p-0" />

                            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                                We are a creative technology and branding company providing A-Z digital solutions to help businesses grow online.
                            </p>

                            <div className="flex gap-3">
                                {[FaFacebook, FaInstagram, FaLinkedin, FaYoutube].map((Icon, i) => (
                                    <a
                                        key={i}
                                        href="#"
                                        className="w-9 h-9 rounded-full bg-[#1A1233] border border-[#A855F7]/20 flex items-center justify-center hover:bg-[#A855F7] hover:border-[#A855F7] transition-all duration-300"
                                    >
                                        <Icon size={16} />
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Quick Links (ROUTED) */}
                        <div>
                            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
                            <ul className="space-y-2">
                                {[
                                    { name: "Home", path: "/" },
                                    { name: "About Us", path: "/about" },
                                    { name: "Services", path: "/services" },
                                    { name: "Portfolio", path: "/portfolio" },
                                    { name: "Blog", path: "/blog" },
                                    { name: "Contact", path: "/contact" },
                                ].map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            to={link.path}
                                            className="text-gray-400 text-sm hover:text-[#A855F7] transition-colors duration-300"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Services (ROUTED) */}
                        <div>
                            <h4 className="text-white font-semibold mb-4">Our Services</h4>
                            <ul className="space-y-2">
                                {[
                                    { name: "Website Development", path: "/services/web-development" },
                                    { name: "Mobile App Development", path: "/services/app-development" },
                                    { name: "Digital Marketing", path: "/services/marketing" },
                                    { name: "Graphic Designing", path: "/services/design" },
                                    { name: "Branding", path: "/services/branding" },
                                    { name: "Video Editing", path: "/services/video-editing" },
                                ].map((service) => (
                                    <li key={service.name}>
                                        <Link
                                            to={service.path}
                                            className="text-gray-400 text-sm hover:text-[#A855F7] transition-colors duration-300"
                                        >
                                            {service.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact */}
                        <div>
                            <h4 className="text-white font-semibold mb-4">Contact Info</h4>

                            <ul className="space-y-3 mb-6">
                                <li className="flex items-start gap-2 text-gray-400 text-sm">
                                    <MapPin size={16} className="mt-0.5 text-[#A855F7]" />
                                    B-201, Sector 63, Noida, Uttar Pradesh - 201301
                                </li>

                                <li className="flex items-center gap-2 text-gray-400 text-sm">
                                    <Phone size={16} className="text-[#A855F7]" />
                                    +91 98765 43210
                                </li>

                                <li className="flex items-center gap-2 text-gray-400 text-sm">
                                    <Mail size={16} className="text-[#A855F7]" />
                                    hello@rozmantra.com
                                </li>

                                <li className="flex items-center gap-2 text-gray-400 text-sm">
                                    <Globe size={16} className="text-[#A855F7]" />
                                    www.rozmantra.com
                                </li>
                            </ul>

                            {/* Newsletter */}
                            <h4 className="text-white font-semibold mb-3">Newsletter</h4>
                            <p className="text-gray-400 text-sm mb-3">
                                Subscribe to get latest updates and offers.
                            </p>

                            <div className="flex flex-col gap-2">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="px-4 py-2 rounded-lg bg-[#1A1233] border border-[#A855F7]/20 text-white text-sm focus:outline-none focus:border-[#A855F7]"
                                />

                                <button className="px-4 py-2 rounded-lg bg-[#A855F7] text-white text-sm font-medium hover:bg-[#9333EA] transition-colors duration-300">
                                    Subscribe
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div className="border-t border-[#A855F7]/10 pt-6 flex flex-wrap justify-between items-center gap-4 text-sm text-gray-400">
                        <p>© 2024 RozMantra. All Rights Reserved.</p>

                        <div className="flex gap-4">
                            <Link to="/privacy" className="hover:text-[#A855F7]">
                                Privacy Policy
                            </Link>
                            <span>|</span>
                            <Link to="/terms" className="hover:text-[#A855F7]">
                                Terms & Conditions
                            </Link>
                        </div>
                    </div>

                    {/* WhatsApp Button */}
                    <a
                        href="https://wa.me/919876543210"
                        target="_blank"
                        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 z-50"
                    >
                        <MessageCircle size={28} />
                    </a>

                </div>
            </footer>
        </div>
    );
}