"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, EffectCards, A11y, Pagination, Mousewheel } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/effect-cards";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/mousewheel";

type Project = {
  title: string;
  description: string;
  technologies: string;
  date: string;
  link: string;
  img: string;
  imgAlt: string;
};

const projectDetails: Project[] = [
  {
    title: "Business Website",
    description:
      "The Agency Landing Page Website is a professional, modern, and visually appealing digital platform designed to showcase the services, expertise, and values of your agency.",
    technologies: "HTML, CSS, JavaScript",
    date: "December 2024",
    link: "https://atlastudios.com/",
    img: "https://zoro-dev.com/images/slider-project-4.png",
    imgAlt: "Business Website",
  },
  {
    title: "WordPress Ecommerce",
    description:
      "A robust and user-friendly online store. Custom theme, intuitive navigation, secure payment gateways, and smooth checkout to boost conversions.",
    technologies: "WordPress, WooCommerce",
    date: "November 2024",
    link: "http://edevhindi.com/shop",
    img: "/images/slider-project-2.png",
    imgAlt: "WordPress Ecommerce",
  },
  {
    title: "WordPress CMS",
    description:
      "Feature-rich CMS for businesses and bloggers: custom themes, plugin support, and a clean dashboard to publish content with ease.",
    technologies: "WordPress, PHP",
    date: "November 2024",
    link: "http://edevhindi.com/",
    img: "https://zoro-dev.com/images/slider-project-3.png",
    imgAlt: "WordPress CMS",
  },
  {
    title: "NextJS Portfolio",
    description:
      "A sleek, high-performance portfolio built with Next.js. SSR for fast loads, responsive design, and smooth navigation.",
    technologies: "Next.js, React",
    date: "November 2024",
    link: "https://portfolio-2-0-theta-topaz.vercel.app/",
    img: "https://zoro-dev.com/images/slider-project-2.png",
    imgAlt: "NextJS Portfolio",
  },
  {
    title: "Business Website",
    description:
      "Another clean, conversion-focused landing experience for agencies with modern visuals and strong CTAs.",
    technologies: "HTML, CSS, JavaScript",
    date: "December 2024",
    link: "#",
    img: "https://zoro-dev.com/images/slider-project-1.png",
    imgAlt: "Business Website",
  },
];

export default function Projects() {
  const [activeIdx, setActiveIdx] = useState(0);

  const nextRef = useRef<HTMLButtonElement | null>(null);
  const prevRef = useRef<HTMLButtonElement | null>(null);

  const active = projectDetails[activeIdx];

  return (
    <section id="projects" className="flex flex-col justify-center  py-24 overflow-hidden h-screen">
      <style>{`
        .projects-swiper .swiper-wrapper {
          transition-timing-function: cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        .projects-swiper .swiper-slide {
          transition: box-shadow 0.4s ease, transform 0.4s ease;
        }
        .projects-swiper .swiper-slide-active article {
          box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.15), 0 0 0 1px rgb(0 0 0 / 0.05);
        }
        .projects-swiper .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: rgb(0 0 0 / 0.2);
          opacity: 1;
          transition: width 0.3s ease, background 0.3s ease;
        }
        .projects-swiper .swiper-pagination-bullet-active {
          width: 24px;
          border-radius: 4px;
          background: rgb(0 0 0 / 0.6);
        }
      `}</style>
      <div className="mx-auto w-full max-w-7xl px-4 md:px-0">
        <div className="flex flex-wrap gap-6 md:flex-nowrap">
          {/* Right: Project details (synced with smooth transition) */}
          <aside
            className="
              w-full rounded-xl p-6 md:w-1/2 md:pl-10
              flex flex-col items-start justify-center text-left
            "
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="w-full"
              >
                <h2 id="project-title" className="text-3xl font-bold text-zinc-900">
                  {active.title}
                </h2>

                <p id="project-description" className="mt-4 text-[18px] leading-relaxed text-zinc-600">
                  {active.description}
                </p>

                <ul className="mt-6 flex flex-col gap-2 text-zinc-700">
                  <li>
                    <strong className="font-medium">Technologies:</strong>{" "}
                    <span id="project-technologies">{active.technologies}</span>
                  </li>
                  <li>
                    <strong className="font-medium">Date:</strong>{" "}
                    <span id="project-date">{active.date}</span>
                  </li>
                  <li>
                    <strong className="font-medium">Live Link:</strong>{" "}
                    <a
                      id="project-link"
                      target="_blank"
                      href={active.link}
                      rel="noreferrer"
                      className="text-blue-600 underline-offset-2 hover:underline"
                    >
                      View Project
                    </a>
                  </li>
                </ul>
              </motion.div>
            </AnimatePresence>
          </aside>

          {/* Left: Swiper */}
          <div className="w-full md:w-1/2">
            <div className="relative projects-swiper-wrapper">
              <Swiper
                modules={[Navigation, Autoplay, EffectCards, A11y, Pagination, Mousewheel]}
                effect="cards"
                loop={true}
                grabCursor 
                speed={600}
                cardsEffect={{
                  perSlideOffset: 8,
                  perSlideRotate: 2,
                  slideShadows: true,
                  rotate: true,
                }}
                autoplay={{
                  delay: 4500,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                mousewheel={{
                  enabled: true,
                  forceToAxis: false,
                  sensitivity: 1,
                  thresholdTime: 350,
                  releaseOnEdges: true,
                }}
                pagination={{
                  clickable: true,
                  el: ".projects-pagination",
                  bulletClass: "swiper-pagination-bullet",
                  bulletActiveClass: "swiper-pagination-bullet-active",
                }}
                onSlideChange={(swiper) => setActiveIdx(swiper.realIndex)}
                onBeforeInit={(swiper) => {
                  swiper.params.navigation = {
                    prevEl: prevRef.current,
                    nextEl: nextRef.current,
                  };
                }}
                onInit={(swiper) => {
                  swiper.navigation.init();
                  swiper.navigation.update();
                }}
                className="projects-swiper overflow-visible"
              >
                {projectDetails.map((p, idx: number) => (
                  <SwiperSlide key={idx} className="swiper-slide shadow-2xl">
                    <article className="rounded-2xl bg-white p-5 shadow-lg transition-shadow duration-300">
                      <h3 className="text-xl font-semibold text-zinc-900">{p.title}</h3>
                      <div className="my-3 overflow-hidden rounded-xl">
                        <div className="relative aspect-16/10 w-full">
                          <Image
                            src={p.img}
                            alt={p.imgAlt}
                            width={1000}
                            height={625}
                            priority={false}
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover w-full h-full"
                          />
                        </div>
                      </div>
                      <p className="line-clamp-2 text-sm text-zinc-600">{p.description}</p>
                    </article>
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Pagination dots */}
              <div className="projects-pagination mt-4 flex justify-center gap-1.5" />

              {/* Navigation */}
              <div className="pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center justify-between px-1 md:px-2">
                <button
                  ref={prevRef}
                  aria-label="Previous project"
                  className="
                    pointer-events-auto inline-flex size-11 items-center justify-center rounded-full
                    bg-white/95 shadow-lg shadow-black/5 ring-1 ring-zinc-200/80 backdrop-blur-sm
                    transition-all duration-200 hover:bg-white hover:shadow-xl hover:scale-105
                    active:scale-95
                  "
                >
                  <svg viewBox="0 0 24 24" className="size-5 text-zinc-700" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>

                <button
                  ref={nextRef}
                  aria-label="Next project"
                  className="
                    pointer-events-auto inline-flex size-11 items-center justify-center rounded-full
                    bg-white/95 shadow-lg shadow-black/5 ring-1 ring-zinc-200/80 backdrop-blur-sm
                    transition-all duration-200 hover:bg-white hover:shadow-xl hover:scale-105
                    active:scale-95
                  "
                >
                  <svg viewBox="0 0 24 24" className="size-5 text-zinc-700" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          
        </div>
      </div>
    </section>
  );
}