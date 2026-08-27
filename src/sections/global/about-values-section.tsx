'use client';

import * as React from 'react';
import { Button } from "@/src/components/ui/button"
import {
  UserStar,
  ArrowRight,
  SearchCheck,
  Award,
  Leaf,
  Lightbulb,
  Handshake,
} from "lucide-react"
import Link from "next/link"
import { motion, type Variants } from "framer-motion";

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

const text = 'Kami akan memberikan semua solusi untuk kebutuhan Anda'

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
    visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
}

const VALUES = [
  {
    title: "Kepuasan pelanggan",
    description: "Kepuasan pelanggan adalah kunci keberhasilan setiap bisnis.",
    icon: <UserStar className="h-5 w-5" />,
  },
  {
    title: "Transparansi",
    description: "Kami percaya pada komunikasi terbuka dan kejujuran.",
    icon: <SearchCheck className="h-5 w-5" />,
  },
  {
    title: "Reputasi",
    description: "Menjunjung tinggi nama kami melalui setiap tindakan.",
    icon: <Award className="h-5 w-5" />,
  },
  {
    title: "Keberlanjutan",
    description: "Mengutamakan praktik ramah lingkungan dalam semua proyek.",
    icon: <Leaf className="h-5 w-5" />,
  },
  {
    title: "Inovasi",
    description: "Mendorong pemikiran kreatif untuk solusi masa depan.",
    icon: <Lightbulb className="h-5 w-5" />,
  },
  {
    title: "Kolaborasi",
    description: "Berkolaborasi dengan berbagai pihak untuk hasil optimal.",
    icon: <Handshake className="h-5 w-5" />,
  },
]

export function AboutValuesSection() {

  const words = text.split(" ");

  return (
    <section className="py-24">
      <motion.div 
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          
      className="container mx-auto max-w-6xl px-6 md:px-12">

        {/* HEADER */}
        <div className="mx-auto mb-20 max-w-2xl text-center">

          <motion.p
            transition={transition} variants={variants}
            className="mb-3 text-sm font-medium text-orange-500">
              Tentang kami
          </motion.p>

          <h2 className="mb-4 text-3xl font-semibold leading-tight md:text-4xl">
            {words.map((word, index) => (
              <React.Fragment key={index}>
                  <motion.span className="inline-block"
                      transition={transition} variants={variants}>
                      {word}
                  </motion.span>
                  {index < words.length - 1 && ' '}
              </React.Fragment>
              ))}
          </h2>

          <motion.p
            transition={transition} variants={variants}
            className="text-base text-muted-foreground">
              Meningkatkan standar layanan dan menyediakan teknologi inovatif
              yang mendukung keamanan dan operasional yang efektif.
          </motion.p>
        </div>

        {/* VALUES GRID */}
        <div className="
            mx-auto mb-20 grid max-w-5xl grid-cols-1 gap-10
            sm:grid-cols-2 lg:grid-cols-3 px-8 lg:px-0"
        >
          {VALUES.map((item) => (
            <motion.div
              key={item.title}
              variants={itemVariants}

              className="flex gap-4"
            >
              <div className="
                flex h-10 w-10 shrink-0 items-center justify-center
                rounded-md border bg-linear-to-b from-accent/50 to-accent text-muted-foreground
              ">
                {item.icon}
              </div>

              <div>
                <h3 className="mb-1 text-base font-semibold">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          transition={transition} variants={variants}
        className="flex justify-center pt-10">
            <Button asChild
            size="lg"
            variant="link"
            className="w-max px-0 justify-center gap-2 hover:text-orange-500 transition-all duration-300 hover:gap-4 hover:no-underline">
              <Link href="/about">
                Selengkapnya tentang kami
                <ArrowRight className="h-4 w-4 transition-transform duration-300 hover:translate-x-1" />
              </Link>
            </Button>
        </motion.div>

      </motion.div>
    </section>
  )
}
