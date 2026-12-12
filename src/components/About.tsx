"use client";

import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export default function About() {
  return (
    <section id="about" className="bg-white">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 py-16 md:grid-cols-[1fr_2.2fr] lg:grid-cols-[290px_1fr_365px] lg:gap-0 lg:px-[14px] lg:pb-[52px] lg:pt-[96px]">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="text-[14px] leading-[1.45] text-black/85"
        >
          We are international
          <br />
          travel agency
        </motion.p>

        <div className="lg:pr-10">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="max-w-[520px] text-[26px] font-medium leading-[1.28] tracking-[-0.01em] text-black sm:text-[30px] lg:text-[31px]"
          >
            We’re working to accelerate change within the tourism industry by bringing{" "}
            <span className="text-black/30">
              together leading industry. This means we can empower people to make more informed.
            </span>
          </motion.p>
          <motion.a
            href="#why"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.3, ease }}
            className="mt-10 inline-flex h-[54px] w-[152px] items-center justify-center rounded-[14px] border border-black/70 text-[14px] font-medium transition hover:bg-black hover:text-white lg:mt-[52px]"
          >
            Read more
          </motion.a>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease }}
          className="overflow-hidden rounded-[28px] md:col-span-2 lg:col-span-1 lg:rounded-[30px]"
        >
          <img
            src="/images/wing-sunset.jpg"
            alt="Airplane wing seen from the window at sunset"
            className="aspect-[365/380] w-full object-cover lg:h-[380px]"
          />
        </motion.div>
      </div>
    </section>
  );
}
