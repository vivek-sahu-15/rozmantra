// import React, { Suspense, useMemo, useRef } from "react";
// import { Canvas, useFrame } from "@react-three/fiber";
// import { ArrowRight, Play } from "lucide-react";
// import * as THREE from "three";

// function ParticleSphere() {
//     const points = useRef();

//     const particles = useMemo(() => {
//         const arr = [];
//         for (let i = 0; i < 5000; i++) {
//             const theta = Math.random() * 2 * Math.PI;
//             const phi = Math.acos(2 * Math.random() - 1);
//             const r = 2;

//             arr.push(
//                 r * Math.sin(phi) * Math.cos(theta),
//                 r * Math.sin(phi) * Math.sin(theta),
//                 r * Math.cos(phi)
//             );
//         }

//         return new Float32Array(arr);
//     }, []);

//     useFrame(({ clock }) => {
//         if (points.current) {
//             points.current.rotation.y = clock.elapsedTime * 0.1;
//             points.current.rotation.x = clock.elapsedTime * 0.05;
//         }
//     });

//     return (
//         <points ref={points}>
//             <bufferGeometry>
//                 <bufferAttribute
//                     attach="attributes-position"
//                     count={particles.length / 3}
//                     array={particles}
//                     itemSize={3}
//                 />
//             </bufferGeometry>

//             <pointsMaterial
//                 size={0.015}
//                 color="#8b5cf6"
//                 transparent
//                 opacity={0.8}
//             />
//         </points>
//     );
// }

// export default function HeroSection() {
//     return (

//         <section className="relative  overflow-hidden bg-[#0A0A1B]">
//             {/* Globe */}

//             <div className="absolute inset-0 z-0">
//                 <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
//                     <Suspense fallback={null}>
//                         <ParticleSphere />
//                     </Suspense>
//                 </Canvas>
//             </div>

//             {/* Glow */}
//             <div className="absolute top-0 right-0 w-150 h-130 bg-purple-500/20 rounded-full blur-[150px]" />
//             <div className="absolute bottom-0 left-1/4 w-100 h-100 bg-blue-500/10 rounded-full blur-[120px]" />

//             {/* Content */}
//             <div className="relative z-10 flex items-center min-h-screen">
//                 <div className="max-w-10xl mx-auto px-6 lg:px-12 w-full">
//                     <div className="grid lg:grid-cols-2 gap-12 items-center">

//                         {/* Left */}
//                         <div>
//                             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-white/5 backdrop-blur-sm mb-8 mt-0">
//                                 <span className="w-2 h-2 bg-purple-500 rounded-full" />
//                                 <span className="text-xs uppercase tracking-widest text-gray-300">
//                                     We Build Brands That Grow
//                                 </span>
//                             </div>

//                             <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
//                                 <span className="text-white">Grow Digitally</span>
//                                 <br />
//                                 <span className="text-white">With </span>
//                                 <span className="bg-linear-to-r from-purple-500 to-pink-400 bg-clip-text text-transparent">
//                                     RozMantra
//                                 </span>
//                             </h1>

//                             <p className="text-gray-400 text-lg leading-relaxed max-w-xl mb-8">
//                                 We are a creative technology and branding company providing
//                                 A-Z digital solutions to help startups and businesses grow online.
//                     </p>

//                             <div className="flex flex-wrap gap-4 mb-10">
//                                 <button className="px-7 py-4 rounded-full bg-linear-to-r from-purple-600 to-violet-700 text-white flex items-center gap-2 hover:scale-105 transition">
//                                     Get Started
//                                     <ArrowRight size={16} />
//                                 </button>

//                                 <button className="px-7 py-4 rounded-full border border-gray-700 text-white flex items-center gap-2 hover:border-purple-500 transition">
//                                     View Our Work
//                                     <Play size={16} />
//                                 </button>
//                             </div>

//                             <div className="flex items-center gap-4">
//                                 <div className="flex -space-x-3">
//                                     {[1, 5, 8, 11].map((id) => (
//                                         <img
//                                             key={id}
//                                             src={`https://i.pravatar.cc/40?img=${id}`}
//                                             alt=""
//                                             className="w-10 h-10 rounded-full border-2 border-[#0A061E]"
//                                         />
//                                     ))}
//                                 </div>

//                                 <div>
//                                     <h3 className="text-white font-bold text-lg">200+</h3>
//                                     <p className="text-gray-400 text-sm">Happy Clients</p>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Right Empty Side */}
// <div className="justify-self-end mt-10">
//   <iframe
//     src="https://lottie.host/embed/187e8dec-fb09-4923-8139-9eb92f2cca91/q5RTngz5qe.lottie"
//     className="w-162.5 h-162.5"
//   />
// </div>
//                         <div />
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// }
import React, { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ArrowRight, Play } from "lucide-react";

function ParticleSphere() {
    const points = useRef();

    const particles = useMemo(() => {
        const arr = [];

        for (let i = 0; i < 5000; i++) {
            const theta = Math.random() * 2 * Math.PI;
            const phi = Math.acos(2 * Math.random() - 1);
            const r = 2;

            arr.push(
                r * Math.sin(phi) * Math.cos(theta),
                r * Math.sin(phi) * Math.sin(theta),
                r * Math.cos(phi)
            );
        }

        return new Float32Array(arr);
    }, []);

    useFrame(({ clock }) => {
        if (points.current) {
            points.current.rotation.y = clock.elapsedTime * 0.1;
            points.current.rotation.x = clock.elapsedTime * 0.05;
        }
    });

    return (
        <points ref={points}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={particles.length / 3}
                    array={particles}
                    itemSize={3}
                />
            </bufferGeometry>

            <pointsMaterial
                size={0.015}
                color="#8b5cf6"
                transparent
                opacity={0.8}
            />
        </points>
    );
}

export default function HeroSection() {
    return (
        <section className="relative overflow-hidden bg-[#0A0A1B]">
            {/* Background Globe */}
            <div className="absolute inset-0 z-0 opacity-70 lg:opacity-100">
                <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                    <Suspense fallback={null}>
                        <ParticleSphere />
                    </Suspense>
                </Canvas>
            </div>

            {/* Glow Effects */}
            <div className="absolute top-0 right-0 w-75 h-75 md:w-125 md:h-125 bg-purple-500/20 rounded-full blur-[150px]" />
            <div className="absolute bottom-0 left-1/4 w-62.5 h-62.5 md:w-100 md:h-100 bg-blue-500/10 rounded-full blur-[120px]" />

            {/* Content */}
            <div className="relative z-10 flex items-center min-h-screen py-10 lg:py-0">
                <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-12 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">

                        {/* Animation First on Mobile */}
                        <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
                            <iframe
                                src="https://lottie.host/embed/187e8dec-fb09-4923-8139-9eb92f2cca91/q5RTngz5qe.lottie"
                                title="RozMantra Animation"
                                className="
                  w-65 h-65
                  sm:w-90 sm:h-90
                  md:w-112.5 md:h-112.5
                  lg:w-162.5 lg:h-162.5
                  border-0
                "
                            />
                        </div>

                        {/* Content Second on Mobile */}
                        <div className="order-2 lg:order-1 text-center lg:text-left">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-white/5 backdrop-blur-sm mb-6">
                                <span className="w-2 h-2 bg-purple-500 rounded-full" />
                                <span className="text-[10px] sm:text-xs uppercase tracking-widest text-gray-300">
                                    We Build Brands That Grow
                                </span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                                <span className="text-white">Grow Digitally</span>
                                <br />
                                <span className="text-white">With </span>
                                <span className=" bg-linear-to-r from-purple-500 to-pink-400 bg-clip-text text-transparent">
                                    RozMantra
                                </span>
                            </h1>

                            <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
                                We are a creative technology and branding company providing A-Z
                                digital solutions to help startups and businesses grow online.
                            </p>

                            {/* Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
                                <button className="px-6 py-3 sm:px-7 sm:py-4 rounded-full bg-linear-to-r from-purple-600 to-violet-700 text-white flex items-center justify-center gap-2 hover:scale-105 transition duration-300">
                                    Get Started
                                    <ArrowRight size={16} />
                                </button>

                                <button className="px-6 py-3 sm:px-7 sm:py-4 rounded-full border border-gray-700 text-white flex items-center justify-center gap-2 hover:border-purple-500 transition duration-300">
                                    View Our Work
                                    <Play size={16} />
                                </button>
                            </div>

                            {/* Happy Clients */}
                            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                                <div className="flex -space-x-3">
                                    {[1, 5, 8, 11].map((id) => (
                                        <img
                                            key={id}
                                            src={`https://i.pravatar.cc/40?img=${id}`}
                                            alt="Client"
                                            className="w-10 h-10 rounded-full border-2 border-[#0A0A1B]"
                                        />
                                    ))}
                                </div>

                                <div className="text-center sm:text-left">
                                    <h3 className="text-white font-bold text-lg">200+</h3>
                                    <p className="text-gray-400 text-sm">Happy Clients</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}