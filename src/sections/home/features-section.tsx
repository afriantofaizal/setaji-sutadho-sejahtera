'use client'

import * as React from 'react';
import { ArrowRight, Fingerprint, Lightbulb, Cctv, Binoculars, ChevronRight  } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/src/components/ui/button'
import { motion, type Variants } from "framer-motion";

/* ----------------------------------
 * MOTION STAGGER
 * ---------------------------------- */
const gridVariants: Variants = {
  hidden: {
    opacity: 1,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.1,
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

const text = 'Solusi keamanan komprehensif'

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    boxShadow: "0 0 0 rgba(0,0,0,0)",
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 18,
      mass: 0.8,
    },
  },
}

type FeatureItem = {
  title: string
  description: string
  icon: React.ReactNode
  href?: string
}

const FEATURES: FeatureItem[] = [
  {
    title: 'Solusi Biometrik',
    description:
      'Autentikasi biometrik canggih dengan sidik jari, pengenalan wajah, dan teknologi multimodal.',
    icon: <Fingerprint />,
    href: '/solutions/biometric'
  },
  {
    title: 'Solusi Intelijen',
    description:
      'Sistem analitik andal yang mengubah data menjadi wawasan untuk pengambilan keputusan.',
    icon: <Lightbulb />,
    href: '/solutions/intelligence'
  },
  {
    title: 'Solusi Pengawasan',
    description:
      'Solusi pengawasan terpadu yang menghadirkan pemantauan real-time dan keamanan andal.',
    icon: <Cctv />,
    href: '/solutions/surveillance'
  },
  {
    title: 'Solusi EO/IR',
    description:
      'Solusi EO/IR (Electro-Optical and Infrared) canggih untuk pengawasan, pengintaian, dan kesadaran presisi.',
    icon: <Binoculars />,
    href: '/solutions/eo-ir'
  },
]

export default function FeaturesSection() {

  const words = text.split(" ");

  return (
    <section className="w-full py-32">
      <div className="mx-auto px-6 md:px-12 xl:px-40">
        <motion.div
              variants={gridVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px"  }}

        className="grid grid-cols-1 lg:grid-cols-2 gap-32">

          {/* LEFT CONTENT */}
          <div
          
          className="flex flex-col justify-center gap-6">

            <motion.p 
              transition={transition} variants={variants}
              className="text-sm font-medium text-orange-500">
                Solusi kami
            </motion.p>

            <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
                {words.map((word, index) => (
                <React.Fragment key={index}>
                    <motion.span className="inline-block" transition={transition} variants={variants}>
                        {word}
                    </motion.span>
                    {index < words.length - 1 && ' '}
                </React.Fragment>
                ))}
            </h1>

            <motion.p 
              transition={transition} variants={variants}
              className="text-base text-muted-foreground leading-relaxed mb-12">
                Solusi keamanan end-to-end yang memastikan integritas sistem,
                melindungi data sensitif, dan memberikan ketenangan bagi organisasi
                Anda. Kami menyelenggarakan kegiatan pengadaan secara elektronik,
                alat dan perangkat telekomunikasi, konsultasi komputer,
                pengadaan barang dan jasa serta konsultasi manajemen.
            </motion.p>
            
            <motion.div
              transition={transition} variants={variants}
            >
              <Button asChild
                size="lg"
                variant="link"
                className="w-max px-0 justify-center gap-2 hover:text-orange-500 transition-all duration-300 hover:gap-4 hover:no-underline">
                  <Link href="/solutions/biometric">
                    Jelajahi selengkapnya
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 hover:translate-x-1" />
                  </Link>
              </Button>
            </motion.div>
            
          </div>

          {/* RIGHT GRID */}
          <div
            
            className="grid gap-4 sm:grid-cols-2"
          >
            {FEATURES.map((item, index) => (
              <Link
                key={index}
                href={item.href ?? "#"}
                className="group block h-full"
              >
                <motion.div
                  variants={cardVariants}
                  whileHover={{ 
                    y: -6, 
                    boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
                    transition: {
                      type: "spring",
                      stiffness: 180,
                      damping: 20,
                    }, }}
                  
                  className="flex h-full flex-col rounded-lg border bg-linear-to-b from-accent/50 to-accent p-6 will-change-transform"
                >
                  {/* ICON */}
                  <div className="mb-4 inline-flex w-fit text-muted-foreground">
                    {item.icon}
                  </div>

                  {/* CONTENT */}
                  <h3 className="mb-2 text-lg font-semibold">
                    {item.title}
                  </h3>

                  <p className="mb-8 text-sm text-muted-foreground">
                    {item.description}
                  </p>

                  {/* CTA */}
                  <div className="group-hover:text-orange-500 mt-auto inline-flex items-center text-sm font-medium gap-2">
                      Pelajari lebih lanjut
                      <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>
              </Link>
            ))}

          </div>

        </motion.div>
      </div>
    </section>
  )
}
