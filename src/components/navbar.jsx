// import hero from  "../assets/logoRM.png";
// import React from "react";
// import { Link } from "react-router-dom";
// export default function Navbar() {
//     return (
//         <nav className="w-full h-20 bg-[#05081c] flex items-center justify-between px-12 border-b border-white/10">

//             {/* Logo */}
//             <div className="flex items-center gap-2">
//                 <img
//                     src={hero}
//                     alt="hero"
//                     className=" h-24"
//                 />
//             </div>

//             {/* Navigation Links */}
//             <ul className="hidden md:flex items-center gap-9 list-none">
//                 <li>
//                     <Link
//                         to="/"
//                         className="text-white text-[15px] font-medium hover:text-[#b14cff] transition-colors"
//                     >
//                         Home
//                     </Link>
//                 </li>

//                 <li>
//                     <Link
//                         to="/About"
//                         className="text-white text-[15px] font-medium hover:text-[#b14cff] transition-colors"
//                     >
//                         About Us
//                     </Link>
//                 </li>

//                 <li>
//                     <Link
//                         to="/services"
//                         className="text-white text-[15px] font-medium hover:text-[#b14cff] transition-colors"
//                     >
//                         Services
//                     </Link>
//                 </li>

//                 <li>
//                     <Link
//                         to="/portfolio"
//                         className="text-white text-[15px] font-medium hover:text-[#b14cff] transition-colors"
//                     >
//                         Portfolio
//                     </Link>
//                 </li>

//                 {/* <li>
//                     <Link
//                         to="#"
//                         className="text-white text-[15px] font-medium hover:text-[#b14cff] transition-colors"
//                     >
//                         Blog
//                     </Link>
//                 </li> */}

//                 <li>
//                     <Link
//                         to="/contact"
//                         className="text-white text-[15px] font-medium hover:text-[#b14cff] transition-colors"
//                     >
//                         Contact
//                     </Link>
//                 </li>
//             </ul>
//             {/* Right Side */}
//             <div className="flex items-center gap-4">
//                 <button className="px-6 py-3 rounded-lg font-medium text-white bg-linear-to-r from-[#A855F7] to-[#3B82F6] hover:from-[#9333EA] hover:to-[#2563EB] shadow-lg shadow-[#A855F7]/30 transition-all duration-300 hover:scale-105">
//                     Get A Quote
//                 </button>
//                 <button
//                     className="w-12 h-12 rounded-full border border-white/30
//     text-white text-xl flex items-center justify-center
//         hover:border-[#b14cff] transition"
//                 >
//                     ☰
//                 </button>
//             </div>
//         </nav>
//     );
// }
import React, { useState } from "react";
import hero from "../assets/logoRM.png";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="w-full bg-[#05081c] border-b border-white/10 sticky top-0 z-50">
            <div className="h-20 flex items-center justify-between px-4 md:px-8 lg:px-12">

                {/* Logo */}
                <div className="flex items-center">
                    <img
                        src={hero}
                        alt="RozMantra"
                        className="h-16 md:h-20 w-auto"
                    />
                </div>

                {/* Desktop Menu */}
                <ul className="hidden lg:flex items-center gap-9">
                    <li>
                        <Link
                            to="/"
                            className="text-white hover:text-[#b14cff] transition"
                        >
                            Home
                        </Link>
                    </li>

                    <li>
                        <Link
                            to="/About"
                            className="text-white hover:text-[#b14cff] transition"
                        >
                            About Us
                        </Link>
                    </li>

                    <li>
                        <Link
                            to="/services"
                            className="text-white hover:text-[#b14cff] transition"
                        >
                            Services
                        </Link>
                    </li>

                    <li>
                        <Link
                            to="/portfolio"
                            className="text-white hover:text-[#b14cff] transition"
                        >
                            Portfolio
                        </Link>
                    </li>

                    <li>
                        <Link
                            to="/contact"
                            className="text-white hover:text-[#b14cff] transition"
                        >
                            Contact
                        </Link>
                    </li>
                </ul>

                {/* Desktop Button */}
                <div className="hidden lg:flex items-center gap-4">
                    <button className="px-6 py-3 rounded-lg font-medium text-white bg-linear-to-r from-[#A855F7] to-[#3B82F6] hover:scale-105 transition-all duration-300">
                        Get A Quote
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="lg:hidden text-white"
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <div
                className={`lg:hidden overflow-hidden transition-all duration-300 ${
                    isOpen
                        ? "max-h-125 border-t border-white/10"
                        : "max-h-0"
                }`}
            >
                <div className="bg-[#05081c] px-6 py-4 flex flex-col gap-5">

                    <Link
                        to="/"
                        onClick={() => setIsOpen(false)}
                        className="text-white hover:text-[#b14cff]"
                    >
                        Home
                    </Link>

                    <Link
                        to="/About"
                        onClick={() => setIsOpen(false)}
                        className="text-white hover:text-[#b14cff]"
                    >
                        About Us
                    </Link>

                    <Link
                        to="/services"
                        onClick={() => setIsOpen(false)}
                        className="text-white hover:text-[#b14cff]"
                    >
                        Services
                    </Link>

                    <Link
                        to="/portfolio"
                        onClick={() => setIsOpen(false)}
                        className="text-white hover:text-[#b14cff]"
                    >
                        Portfolio
                    </Link>

                    <Link
                        to="/contact"
                        onClick={() => setIsOpen(false)}
                        className="text-white hover:text-[#b14cff]"
                    >
                        Contact
                    </Link>

                    <button className="w-full mt-2 py-3 rounded-lg font-medium text-white bg-linear-to-r from-[#A855F7] to-[#3B82F6]">
                        Get A Quote
                    </button>
                </div>
            </div>
        </nav>
    );
}