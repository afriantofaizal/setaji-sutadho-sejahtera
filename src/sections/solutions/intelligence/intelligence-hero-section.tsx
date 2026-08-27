'use client'

import Image from 'next/image'
import { Lightbulb } from 'lucide-react'
import assets from '@/src/assets/assets'
import { Magnetic } from '@/src/components/ui/shadcn-io/magnetic'
import { motion, type Variants } from "framer-motion";
import BlurText from "@/src/components/ui/shadcn-io/blur-text";
import { BackgroundGradient } from "@/src/components/ui/shadcn-io/background-gradient"

/* ----------------------------------
 * MOTION STAGGER
 * ---------------------------------- */
const gridVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.10,
    },
  },
}

/* ----------------------------------
 * MOTION BLUR
 * ---------------------------------- */
const transition = { duration: 1.5, ease: [0.25, 0.1, 0.25, 1], } as const;
const variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(10px)", },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", },
};

export function IntelligenceHeroSection(){

  return (
    <section className="py-32">
      <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          
      className="mx-auto grid grid-cols-1 gap-24 px-6 md:grid-cols-2 md:items-center md:px-12 lg:px-24 xl:px-40">
        {/* LEFT CONTENT */}
        <div className="space-y-8">

          <BlurText
              text="Solusi intelijen berbasis data"
              delay={50}
              animateBy="words"
              direction="top"
              className="text-4xl font-extrabold leading-snug sm:text-5xl"
            />

          <motion.p
              transition={transition} variants={variants}

          className="max-w-xl text-base leading-relaxed text-muted-foreground">
            Ancaman ada di mana-mana. Namun, ancaman yang tidak terlihat adalah yang memerlukan seperangkat solusi khusus untuk mengatasi dan mencegah ancaman ini dari membahayakan operasi pengguna akhir. Dengan mitra terpercaya kami, kami menyediakan solusi siap pakai dan menciptakan solusi terintegrasi yang disesuaikan agar dapat memberikan alat terbaik untuk menghadapi tantangan kompleks di dalam domain intelijen.
          </motion.p>

        </div>

        {/* RIGHT VISUAL */}
        <motion.div
            transition={transition} variants={variants}

        className="relative flex items-center justify-center">
          {/* Illustration */}
          <Magnetic>
            <div className="rounded-2xl p-2 bg-muted border mask-b-from-20% mask-b-to-100%">
              <Image
                src={assets.intelligence_hero}
                alt="Intelligence technology illustration"
                width={520}
                height={420}
                className="rounded-lg"
                loading='lazy'
              />
            </div>
          </Magnetic>

          {/* Floating icon */}
          <div className='absolute -bottom-6 left-1/2 flex p-2 -translate-x-1/2 items-center justify-center'>
            <div className='p-1 bg-muted/50 rounded-3xl'>
              <BackgroundGradient className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-linear-to-b from-accent/50 to-accent text-orange-500">
                <Lightbulb className="h-8 w-8" />
              </BackgroundGradient>
            </div>
          </div>
        </motion.div>

      </motion.div>
    </section>
  )
}
