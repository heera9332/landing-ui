"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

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

export default function ShowCaseMobile() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="show-case-mobile"
      className={cn(
        "relative flex min-h-screen w-full flex-col overflow-hidden bg-gradient-to-b from-slate-900 via-slate-950 to-black",
        "block md:hidden"
      )}
    >
      {/* Header: top of screen, compact for mobile */}
      <div className="shrink-0 px-4 pt-6 pb-3 sm:px-5 sm:pt-8 sm:pb-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ duration: 0.45 }}
        >
          <h2 className="text-2xl font-bold leading-tight text-white sm:text-3xl">
            Everything you need to{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              succeed
            </span>
          </h2>

          <p className="mt-2 max-w-md text-sm text-slate-400 sm:mt-3 sm:text-base">
            Discover tools designed to help you scale faster and build
            exceptional digital experiences.
          </p>
        </motion.div>
      </div>

      {/* Horizontal scroll: touch-friendly, scroll-snap */}
      <div
        ref={scrollRef}
        className={cn(
          "flex min-h-0 flex-1 items-center overflow-x-auto overflow-y-hidden",
          "scroll-smooth px-4 pb-6 pt-2",
          "[scrollbar-width:none] [-webkit-overflow-scrolling:touch]"
        )}
        style={{ scrollSnapType: "x mandatory" }}
        role="region"
        aria-label="Feature cards"
      >
        {cards.map((card) => (
          <div
            key={card.id}
            className="card flex shrink-0 snap-center"
            style={{
              scrollSnapAlign: "center",
              width: "min(88vw, 20rem)",
            }}
          >
            <div className="mx-1.5 sm:mx-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10px" }}
                transition={{ duration: 0.35 }}
                className={cn(
                  "group relative w-full overflow-hidden rounded-2xl border border-slate-700 bg-slate-800/40 p-4 shadow-2xl backdrop-blur-xl transition-all active:border-blue-500/40",
                  "h-[280px] sm:h-[320px]"
                )}
              >
                <div
                  className={cn(
                    "absolute inset-0 opacity-0 bg-gradient-to-br transition group-active:opacity-10",
                    card.color
                  )}
                />

                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                      {card.category}
                    </span>

                    <h3 className="mt-1.5 text-lg font-bold text-white sm:mt-2 sm:text-xl">
                      {card.title}
                    </h3>

                    <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-slate-300 sm:mt-2">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between sm:mt-4">
                    <div
                      className={cn(
                        "h-1 w-10 rounded-full bg-gradient-to-r",
                        card.color
                      )}
                    />

                    <motion.div
                      whileTap={{ scale: 0.95 }}
                      className="text-slate-400 transition group-active:text-blue-400"
                    >
                      <ArrowRight className="size-5" />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        ))}
        <div className="w-2 shrink-0" aria-hidden />
      </div>
    </section>
  );
}
