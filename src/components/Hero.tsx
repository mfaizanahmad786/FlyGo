"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="bg-white px-3 pb-6 sm:px-5 sm:pb-10 lg:px-[20px]">
      <div className="relative mx-auto max-w-[1400px]">
        {/* Sky container */}
        <div
          className="relative overflow-hidden rounded-[28px] bg-cover bg-center sm:rounded-[40px] lg:rounded-[48px]"
          style={{ backgroundImage: "url(/images/hero-sky.jpg)" }}
        >
          <div className="p-4 sm:p-10 lg:p-[80px]">
            {/* Thick white inner frame */}
            <div className="relative rounded-[26px] bg-white p-3 sm:rounded-[40px] sm:p-4 lg:rounded-[46px] lg:p-[20px]">
              <div className="relative flex flex-col overflow-hidden rounded-[18px] lg:block lg:h-[668px] lg:overflow-visible lg:rounded-[28px]">
                {/* Left white panel */}
                <div className="relative z-10 flex flex-col bg-white px-4 pb-8 pt-6 sm:px-8 lg:h-full lg:w-[52%] lg:bg-transparent lg:px-0 lg:pb-0 lg:pt-0">
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.5 }}
                    className="flex items-start gap-3 lg:absolute lg:left-[32px] lg:top-[72px]"
                  >
                    <span className="mt-[9px] hidden h-px w-[26px] bg-black/60 sm:block" />
                    <p className="max-w-[230px] text-[13px] leading-[1.45] text-black/80 sm:text-[14px]">
                      As an independent entity,
                      <br />
                      we provide supportive and neutral
                      <br />
                      governance to our coalition
                    </p>
                  </motion.div>

                  <div className="mt-8 overflow-hidden lg:absolute lg:bottom-[44px] lg:left-[32px] lg:mt-0">
                    <motion.h1
                      initial={{ opacity: 0, x: -120 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                      className="font-display text-[64px] font-extrabold uppercase leading-[0.86] tracking-[-0.005em] text-black sm:text-[96px] lg:text-[124px] xl:text-[132px]"
                    >
                      Travel
                      <br />
                      Around
                      <br />
                      The&nbsp;&nbsp;World
                    </motion.h1>
                  </div>
                </div>

                {/* Right sky window */}
                <div
                  className="relative h-[260px] bg-cover bg-center sm:h-[380px] lg:absolute lg:bottom-0 lg:right-0 lg:top-0 lg:h-auto lg:w-[46.5%] lg:rounded-[26px]"
                  style={{ backgroundImage: "url(/images/hero-sky.jpg)", backgroundPosition: "70% 40%" }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Breakout airliner */}
        <motion.img
          src="/images/hero-plane.png"
          alt="Commercial airliner taking off"
          initial={{ opacity: 0, x: 260, y: 40 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1.3, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute bottom-[5%] left-[14%] z-20 w-[88%] max-w-none select-none drop-shadow-[0_18px_30px_rgba(20,50,80,0.18)] sm:bottom-[6%] sm:left-[18%] sm:w-[84%] lg:bottom-auto lg:left-[35.7%] lg:top-[26%] lg:w-[64.2%]"
          draggable={false}
        />
      </div>
    </section>
  );
}
