"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface Card {
    id: number;
    category: string;
    title: string;
    description: string;
    color: string;
}

const cards: Card[] = [
    {
        id: 1,
        category: "Analytics",
        title: "Deep Insights",
        description:
            "Understand your users with powerful analytics and real-time reporting tools.",
        color: "from-blue-500 to-cyan-500",
    },
    {
        id: 2,
        category: "Performance",
        title: "Lightning Fast",
        description:
            "Optimized infrastructure delivers sub-millisecond response times globally.",
        color: "from-violet-500 to-purple-500",
    },
    {
        id: 3,
        category: "Security",
        title: "Enterprise Grade",
        description:
            "Bank-level security with advanced encryption and compliance standards.",
        color: "from-emerald-500 to-teal-500",
    },
    {
        id: 4,
        category: "Integration",
        title: "Seamless APIs",
        description:
            "Connect with any tool in your stack through our comprehensive API.",
        color: "from-orange-500 to-red-500",
    },
    {
        id: 5,
        category: "Support",
        title: "24/7 Support",
        description:
            "Expert support team available round the clock to help you succeed.",
        color: "from-pink-500 to-rose-500",
    },
];

export default function ScrollShowcase() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const scrollerRef = useRef<HTMLDivElement>(null);



    useEffect(() => {
        if (!sectionRef.current || !scrollerRef.current) return;

        const ctx = gsap.context(() => {

            const totalWidth =
                scrollerRef.current!.scrollWidth - window.innerWidth;

            const horizontalTween = gsap.to(scrollerRef.current, {
                x: -totalWidth,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: () => `+=${totalWidth}`,
                    scrub: 1,
                    pin: true,
                },
            });

            gsap.utils.toArray(".card").forEach((card: any) => {
                gsap.fromTo(
                    card,
                    { opacity: 0, y: 80, scale: 0.9 },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.8,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: card,
                            containerAnimation: horizontalTween,
                            start: "left center",
                        },
                    }
                );
            });

        });

        return () => ctx.revert();
    }, []);
    return (
        <section
            ref={sectionRef}
            className="relative h-screen w-full overflow-hidden bg-gradient-to-b from-slate-900 via-slate-950 to-black "
            id="show-case"
        >
            <div className="absolute top-32 left-8 md:left-16 z-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white">
                        Everything you need to <br />
                        <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                            succeed
                        </span>
                    </h2>

                    <p className="mt-4 max-w-xl text-slate-400">
                        Discover tools designed to help you scale faster and build
                        exceptional digital experiences.
                    </p>
                </motion.div>
            </div>

            <div
                ref={scrollerRef}
                className="flex h-[140%] md:h-full items-center"
            >
                {cards.map((card) => (
                    <div
                        key={card.id}
                        className="card flex-shrink-0 w-screen flex items-center justify-center px-8 md:px-20"
                    >
                        <div className="group relative h-[420px] w-full max-w-md overflow-hidden rounded-3xl bg-slate-800/40 border border-slate-700 backdrop-blur-xl p-10 shadow-2xl transition-all hover:border-blue-500/40 hover:shadow-blue-500/20">

                            <div
                                className={`absolute inset-0 opacity-0 group-hover:opacity-10 bg-gradient-to-br ${card.color} transition`}
                            />

                            <div className="relative z-10 flex h-full flex-col justify-between">
                                <div>
                                    <span className="text-sm font-semibold uppercase tracking-wider text-blue-400">
                                        {card.category}
                                    </span>

                                    <h3 className="mt-4 text-3xl font-bold text-white">
                                        {card.title}
                                    </h3>

                                    <p className="mt-4 text-slate-300 leading-relaxed">
                                        {card.description}
                                    </p>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div
                                        className={`h-1 w-14 rounded-full bg-gradient-to-r ${card.color}`}
                                    />

                                    <motion.div
                                        whileHover={{ x: 6 }}
                                        className="text-slate-400 group-hover:text-blue-400 transition"
                                    >
                                        <ArrowRight size={24} />
                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}