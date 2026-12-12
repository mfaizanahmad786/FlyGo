"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const item = (i: number) => ({
  initial: { opacity: 0, y: 40, scale: 0.96 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.7, delay: i * 0.12, ease },
});

export default function WhyWeDoIt() {
  return (
    <section id="why" className="bg-mist">
      <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-16 lg:px-[14px] lg:pb-[20px] lg:pt-[92px]">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
          className="font-display text-center text-[64px] font-extrabold uppercase leading-[0.9] sm:text-[88px] lg:text-[104px]"
        >
          Why we do it
        </motion.h2>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-[76px] lg:grid-cols-[358fr_1054fr] lg:gap-[16px]">
          {/* Column 1 */}
          <div className="flex flex-col gap-4 lg:gap-[16px]">
            <motion.div
              {...item(0)}
              className="flex flex-col rounded-[28px] bg-white p-7 lg:h-[446px] lg:rounded-[30px] lg:px-[26px] lg:pb-[36px] lg:pt-[40px]"
            >
              <p className="font-display text-[76px] font-extrabold leading-none lg:text-[92px]">76%</p>
              <p className="mt-8 max-w-[220px] text-[15px] leading-[1.45] text-black/80 lg:mt-[118px]">
                of travellers want to travel more sustainably over the coming 12 months
              </p>
              <a
                href="#routes"
                className="mt-8 inline-flex h-[52px] w-[150px] items-center justify-center rounded-[14px] border border-black/70 text-[14px] font-medium transition hover:bg-black hover:text-white lg:mt-auto"
              >
                Read more
              </a>
            </motion.div>
            <motion.div {...item(3)} className="overflow-hidden rounded-[28px] lg:h-[314px] lg:rounded-[30px]">
              <img
                src="/images/why-wing-ocean.jpg"
                alt="Airplane wing above the ocean and coastline"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </div>

          {/* Columns 2 & 3 */}
          <div className="flex flex-col gap-4 lg:gap-[16px]">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-[516fr_506fr] lg:gap-[16px]">
              <motion.div
                {...item(1)}
                className="flex flex-col rounded-[28px] bg-white p-7 lg:h-[244px] lg:rounded-[30px] lg:px-[42px] lg:pb-[30px] lg:pt-[40px]"
              >
                <p className="font-display text-[56px] font-extrabold leading-none lg:text-[64px]">159 MN</p>
                <div className="mt-8 flex items-end justify-between gap-4 lg:mt-auto">
                  <p className="max-w-[230px] text-[15px] leading-[1.45] text-black/80">
                    Have selected lower emissions flights on Skyscanner.
                  </p>
                  <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[16px] bg-black text-white">
                    <ArrowUpRight size={22} />
                  </span>
                </div>
              </motion.div>
              <motion.div {...item(2)} className="overflow-hidden rounded-[28px] lg:h-[244px] lg:rounded-[30px]">
                <img
                  src="/images/why-transat.jpg"
                  alt="Air Transat airplane flying in a blue sky"
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-[694fr_344fr] lg:gap-[16px]">
              <motion.div {...item(4)} className="overflow-hidden rounded-[28px] lg:h-[514px] lg:rounded-[30px]">
                <img
                  src="/images/why-united.jpg"
                  alt="United Airlines airplane on the tarmac"
                  className="h-full w-full object-cover"
                />
              </motion.div>
              <div className="flex flex-col gap-4 lg:gap-[16px]">
                <motion.div
                  {...item(5)}
                  className="flex flex-col rounded-[28px] bg-white/70 p-7 lg:h-[268px] lg:rounded-[30px] lg:px-[34px] lg:pb-[36px] lg:pt-[40px]"
                >
                  <p className="font-display text-[56px] font-extrabold leading-none text-black/80 lg:text-[62px]">83.5</p>
                  <p className="mt-8 max-w-[200px] text-[15px] leading-[1.45] text-black/60 lg:mt-auto">
                    It’s not always easy for travellers to know
                  </p>
                </motion.div>
                <motion.div
                  {...item(6)}
                  className="flex flex-col rounded-[28px] bg-black p-7 text-white lg:h-[230px] lg:rounded-[30px] lg:px-[34px] lg:pb-[32px] lg:pt-[44px]"
                >
                  <p className="font-display text-[56px] font-extrabold uppercase leading-none lg:text-[62px]">8 in 10</p>
                  <p className="mt-8 max-w-[200px] text-[15px] leading-[1.45] text-white/75 lg:mt-auto">
                    Feel overwhelmed by starting the process
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
