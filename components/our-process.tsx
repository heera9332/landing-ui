"use client";

import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Mousewheel, Pagination, Keyboard } from "swiper/modules";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "swiper/css";
import "swiper/css/pagination";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    title: "Fill the Form",
    description:
      "Tell us about your project, goals, and ideas using our onboarding form.",
  },
  {
    title: "Meeting",
    description:
      "We schedule a discovery meeting to understand your goals and expectations.",
  },
  {
    title: "Requirement & Timeline",
    description:
      "We finalize requirements, scope of work, timeline, and budget.",
  },
  {
    title: "Development",
    description:
      "Our team begins development using modern tools and agile workflows.",
  },
  {
    title: "Preview",
    description:
      "You receive a preview build to review before final deployment.",
  },
  {
    title: "Live",
    description:
      "After approval, the project goes live and we ensure everything runs smoothly.",
  },
];

const slideBgColors = [
  "#0f172a", // slate-900
  "#0c4a6e", // sky-900
  "#1e3a5f", // blue-900
  "#312e81", // indigo-900
  "#4c1d95", // violet-900
  "#701a75", // fuchsia-900
];

interface OurProcessProps {
  className?: string;
}

export default function OurProcess({ className }: OurProcessProps) {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=100vh",
        pin: true,
        pinSpacing: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className={cn("relative min-h-screen w-full text-white overflow-hidden", className)}
    >
      <div className="h-screen w-full">
        <Swiper
          direction="vertical"
          slidesPerView={1}
          speed={900}
          mousewheel={{
            forceToAxis: true,
            sensitivity: 1,
            releaseOnEdges: true,
          }}
          keyboard={{ enabled: true }}
          pagination={{
            clickable: true,
          }}
          modules={[Mousewheel, Pagination, Keyboard]}
          onSlideChange={(swiper) => setActive(swiper.realIndex)}
          className="h-screen"
        >
          {steps.map((step, index) => (
            <SwiperSlide key={index}>
              <div
                className="flex h-screen w-full items-center justify-center px-6 transition-colors duration-500"
                style={{ backgroundColor: slideBgColors[index % slideBgColors.length] }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 60, filter: "blur(8px)" }}
                  animate={
                    active === index
                      ? { opacity: 1, y: 0, filter: "blur(0px)" }
                      : { opacity: 0, y: 40, filter: "blur(4px)" }
                  }
                  transition={{
                    duration: 0.65,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  className="max-w-2xl text-center"
                >
                  <div className="mb-4 text-sm uppercase tracking-widest text-blue-400">
                    Step {index + 1}
                  </div>

                  <h2 className="text-4xl md:text-5xl font-bold">
                    {step.title}
                  </h2>

                  <p className="mt-6 text-lg text-gray-300 leading-relaxed">
                    {step.description}
                  </p>

                  <div className="mt-10 flex justify-center gap-2">
                    {steps.map((_, i) => (
                      <div
                        key={i}
                        className={`h-2 rounded-full transition-all ${i === active
                          ? "w-10 bg-blue-500"
                          : "w-3 bg-gray-600"
                          }`}
                      />
                    ))}
                  </div>

                </motion.div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}