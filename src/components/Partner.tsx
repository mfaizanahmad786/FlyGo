"use client";

import { motion } from "framer-motion";

const cards = [
  {
    n: "01",
    title: "Collaboration",
    text: "Collaboration is the process of two or more people, entities or organizations working together to complete",
  },
  {
    n: "02",
    title: "Networking",
    text: "Networking is the process of making connections and building relationships. These connections can provide",
  },
  {
    n: "03",
    title: "Scale",
    text: "Scale is the ratio to represent the relation between the dimensions of a model or scaled figure.",
  },
  {
    n: "04",
    title: "Collective Power",
    text: "Collective Power inspires, educates, and supports new activists and leadership to create a world.",
  },
];

function Card({ c, i }: { c: (typeof cards)[number]; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col rounded-[30px] bg-white p-7 lg:h-[378px] lg:rounded-[34px] lg:px-[42px] lg:pb-[40px] lg:pt-[38px]"
    >
      <span className="flex h-[52px] w-[52px] items-center justify-center rounded-[16px] bg-black text-[15px] font-medium text-white">
        {c.n}
      </span>
      <h3 className="mt-10 text-[28px] font-medium tracking-[-0.01em] lg:mt-auto lg:text-[31px]">{c.title}</h3>
      <p className="mt-4 max-w-[360px] text-[15px] leading-[1.5] text-black/70">{c.text}</p>
    </motion.div>
  );
}

export default function Partner() {
  return (
    <section id="partner" className="bg-white">
      <div className="rounded-t-[36px] bg-sand lg:rounded-t-[48px]">
        <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-16 lg:px-[14px] lg:pb-[96px] lg:pt-[108px]">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-[483fr_461fr_459fr] lg:gap-x-[14px] lg:gap-y-[28px]">
            <motion.h2
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7 }}
              className="font-display mb-6 text-[64px] font-extrabold uppercase leading-[0.86] sm:text-[88px] md:col-span-2 lg:col-span-1 lg:mb-0 lg:text-[100px]"
            >
              Become a
              <br />
              Partner
            </motion.h2>
            <Card c={cards[0]} i={0} />
            <Card c={cards[1]} i={1} />
            <Card c={cards[2]} i={2} />
            <Card c={cards[3]} i={3} />
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex items-center justify-center py-6 lg:py-0"
            >
              <a href="#partner" className="text-center text-[14px] leading-[1.4] text-black/80 underline-offset-4 hover:underline">
                Join today
                <br />
                as a partner
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
