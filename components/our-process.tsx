"use client";
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Mousewheel, Pagination, Keyboard } from "swiper/modules";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2 } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    title: "Fill the Form",
    description:
      "Tell us about your project, goals, and ideas using our onboarding form. We'll gather all the essential details to understand your vision.",
    image: "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
  },
  {
    title: "Discovery Meeting",
    description:
      "We schedule a comprehensive discovery meeting to dive deep into your goals, expectations, and success criteria.",
    image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
  },
  {
    title: "Requirement & Timeline",
    description:
      "We finalize requirements, scope of work, timeline, and budget with complete transparency and alignment.",
    image: "https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
  },
  {
    title: "Development",
    description:
      "Our expert team begins development using cutting-edge tools, modern frameworks, and agile workflows.",
    image: "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
  },
  {
    title: "Preview & Review",
    description:
      "You receive a preview build to thoroughly review, test, and provide feedback before final deployment.",
    image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
  },
  {
    title: "Launch & Support",
    description:
      "After approval, the project goes live with our full support. We ensure everything runs smoothly and your users have an amazing experience.",
    image: "https://images.pexels.com/photos/276452/pexels-photo-276452.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
  },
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
              <div className="relative flex h-screen w-full items-center justify-center px-6">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700"
                  style={{
                    backgroundImage: `url(${step.image})`,
                    transform: active === index ? 'scale(1)' : 'scale(1.1)',
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-900/80 to-slate-900/70" />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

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
                  className="relative z-10 max-w-3xl text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={active === index ? { scale: 1 } : { scale: 0 }}
                    transition={{ delay: 0.2, duration: 0.4, ease: "backOut" }}
                    className="mb-6 inline-flex items-center justify-center"
                  >
                    <div className="relative">
                      <div className="absolute inset-0 animate-ping rounded-full bg-emerald-400/40" />
                      <CheckCircle2 className="relative h-16 w-16 text-emerald-400" strokeWidth={1.5} />
                    </div>
                  </motion.div>

                  <div className="mb-4 inline-block rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm">
                    <span className="text-sm font-semibold uppercase tracking-widest text-emerald-300">
                      Step {index + 1} of {steps.length}
                    </span>
                  </div>

                  <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                    {step.title}
                  </h2>

                  <p className="mt-6 text-xl md:text-2xl text-gray-200 leading-relaxed max-w-2xl mx-auto font-light">
                    {step.description}
                  </p>

                  <div className="mt-12 flex justify-center gap-2">
                    {steps.map((_, i) => (
                      <div
                        key={i}
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                          i === active
                            ? "w-12 bg-emerald-400 shadow-lg shadow-emerald-400/50"
                            : i < active
                            ? "w-8 bg-emerald-600/60"
                            : "w-4 bg-gray-600/60"
                        }`}
                      />
                    ))}
                  </div>

                  {active < steps.length - 1 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                      className="mt-16 text-sm text-gray-400 flex items-center justify-center gap-2"
                    >
                      <span>Scroll or swipe to continue</span>
                      <motion.div
                        animate={{ y: [0, 4, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        ↓
                      </motion.div>
                    </motion.div>
                  )}
                </motion.div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
