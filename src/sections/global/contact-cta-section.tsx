'use client';

import { Contact, Mail, Phone } from "lucide-react"
import { Button } from "@/src/components/ui/button"
import Link from "next/link"
import { motion, type Variants } from "framer-motion";
import BlurText from "../../components/ui/shadcn-io/blur-text";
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
const transition = { duration: 1, ease: [0.25, 0.1, 0.25, 1], } as const;
const variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(10px)", },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", },
};

export function ContactCtaSection() {

  return (
    <section className="py-32">
      <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}

      className="mx-auto px-6 md:px-12 xl:px-40">

        <BackgroundGradient className="relative overflow-hidden rounded-2xl bg-linear-to-br from-accent/50 to-accent py-10 lg:py-20 px-10 lg:px-20">

            <div className="max-w-2xl flex flex-col gap-6 mb-20">

              <BlurText
                text="Siap meningkatkan operasi keamanan Anda?"
                delay={50}
                animateBy="words"
                direction="top"
                className="text-3xl font-extrabold leading-tight md:text-4xl lg:text-5xl"
              />

              <motion.p
                  transition={transition} variants={variants}
              className="text-xl font-medium text-accent-foreground/80">
                Hubungi kami untuk membahas bagaimana solusi kami dapat
                memenuhi kebutuhan Anda.
              </motion.p>
            </div>

            <motion.div
              transition={transition} variants={variants}
            >
              <Button asChild size="lg" className="gap-2 hover:scale-[1.02] transition-transform duration-200">
                <Link href="/contact">
                    Hubungi kami
                </Link>
              </Button>
            </motion.div>

            {/* RIGHT DECORATION */}
            <div className="opacity-5">
                <Phone className="absolute h-8 w-8 md:h-16 md:w-16 right-24 md:right-72 top-20" />
                <Contact className="absolute h-28 w-28 md:h-56 md:w-56 -right-12 top-20" />
                <Mail className="absolute h-16 w-16 md:h-32 md:w-32 right-10 md:right-40 bottom-8" />
            </div>

        </BackgroundGradient>

      </motion.div>
    </section>
  )
}
