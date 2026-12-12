"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const cards = [
  { title: "Aviation", img: "/images/what-aviation.jpg", alt: "Airplane wing above the clouds at sunset" },
  { title: "Accommodation", img: "/images/what-accommodation.jpg", alt: "Commercial airplane flying above clouds" },
  { title: "Certifications", img: "/images/what-certifications.jpg", alt: "Commercial airplane parked on the tarmac" },
];

export default function WhatWeDo() {
  return (
    <section id="services" className="bg-white">
      <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-10 lg:px-[14px] lg:pb-[64px] lg:pt-[56px]">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
          className="font-display text-[64px] font-extrabold uppercase leading-[0.9] sm:text-[88px] lg:text-[104px]"
        >
          What we do
        </motion.h2>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-[44px] lg:gap-[27px]">
          {cards.map((c, i) => (
            <motion.a
              href="#routes"
              key={c.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="group relative block aspect-[484/322] overflow-hidden rounded-[28px] lg:rounded-[32px]"
            >
              <img
                src={c.img}
                alt={c.alt}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent" />
              <span className="absolute bottom-6 left-6 text-[22px] font-medium text-white lg:bottom-[26px] lg:left-[26px] lg:text-[24px]">
                {c.title}
              </span>
              {i < 2 && (
                <span className="absolute bottom-5 right-5 flex h-[52px] w-[52px] items-center justify-center rounded-[14px] bg-white text-black transition group-hover:bg-black group-hover:text-white lg:bottom-[22px] lg:right-[22px]">
                  <ArrowUpRight size={22} />
                </span>
              )}
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
