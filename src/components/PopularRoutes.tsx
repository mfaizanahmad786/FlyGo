"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowLeftRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const routes = [
  { from: "London", to: "Bangkok", img: "/images/route-bangkok.jpg", dates: "Fri, May 31 – Mon, Jun 16", price: "$540.00" },
  { from: "Sydney", to: "Thailand", img: "/images/route-thailand.jpg", dates: "Fri, May 31 – Mon, Jun 10", price: "$670.00" },
  { from: "Paris", to: "Egypt", img: "/images/route-egypt.jpg", dates: "Fri, May 31 – Mon, Jun 30", price: "$1200.00" },
  { from: "Chicago", to: "Dubai", img: "/images/route-chicago.jpg", dates: "Fri, May 31 – Mon, Jun 20", price: "$980.00" },
  { from: "Rome", to: "Tokyo", img: "/images/route-tokyo.jpg", dates: "Fri, Jun 07 – Mon, Jun 24", price: "$890.00" },
  { from: "Madrid", to: "Zurich", img: "/images/route-zurich.jpg", dates: "Fri, Jun 14 – Mon, Jul 01", price: "$410.00" },
];

export default function PopularRoutes() {
  const scroller = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    const el = scroller.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-route-card]");
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="routes" className="overflow-hidden bg-white">
      <div className="mx-auto max-w-[1440px] pt-16 lg:pt-[112px]">
        <div className="flex items-end justify-between px-5 lg:px-[14px]">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7 }}
            className="font-display text-[60px] font-extrabold uppercase leading-[0.9] sm:text-[88px] lg:text-[104px]"
          >
            Popular routes
          </motion.h2>
          <div className="mb-2 flex items-center gap-3">
            <button
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              aria-label="Previous routes"
              className="flex h-[46px] w-[46px] items-center justify-center rounded-[12px] border border-black/10 text-black/40 transition hover:border-black/40 hover:text-black disabled:cursor-default disabled:opacity-60 lg:h-[50px] lg:w-[50px]"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              aria-label="Next routes"
              className="flex h-[46px] w-[46px] items-center justify-center rounded-[12px] border border-black/70 text-black transition hover:bg-black hover:text-white disabled:cursor-default disabled:opacity-40 lg:h-[50px] lg:w-[50px]"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div
          ref={scroller}
          className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-16 lg:mt-[52px] lg:gap-[20px] lg:px-[14px] lg:pb-[64px]"
        >
          {routes.map((r, i) => (
            <motion.article
              data-route-card
              key={r.from + r.to}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: Math.min(i, 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="w-[78vw] shrink-0 snap-start sm:w-[340px] lg:w-[389px]"
            >
              <div className="group overflow-hidden rounded-[32px] lg:rounded-[40px]">
                <img
                  src={r.img}
                  alt={`${r.to} destination`}
                  className="aspect-[389/502] w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-5 text-center lg:mt-[22px]">
                <h3 className="flex items-center justify-center gap-5 text-[22px] font-semibold lg:text-[24px]">
                  <span>{r.from}</span>
                  <ArrowLeftRight size={20} strokeWidth={1.8} />
                  <span>{r.to}</span>
                </h3>
                <p className="mt-2 text-[13px] text-black/60">{r.dates}</p>
                <p className="mt-1.5 text-[13px] text-black/80">
                  <span className="text-black/50">From </span>
                  {r.price}
                </p>
              </div>
            </motion.article>
          ))}
          <div className="w-1 shrink-0" aria-hidden />
        </div>
      </div>
    </section>
  );
}
