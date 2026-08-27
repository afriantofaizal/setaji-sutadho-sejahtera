"use client"

import * as React from 'react'
import { useTheme } from "next-themes"
import Image from 'next/image'
import assets from "@/src/assets/assets"
import { Button } from "@/src/components/ui/button"
import Link from 'next/link'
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

const Logo: React.FC = () => {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted || !resolvedTheme) {
    return <div className="h-12 w-32" />
  }

  return (
    <Image
      src={resolvedTheme === 'dark' ? assets.logo_only_dark : assets.logo_only_light}
      alt="Logo"
      height={72}
      priority
      draggable={false}
    />
  )
}

export function CtaLicenseVerification() {
    
  return (
    <section className="py-32">
      <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}

      className="container mx-auto px-4">

        <div className="flex flex-col items-center text-center">

          {/* LOGO / ICON */}
          <motion.div
              transition={transition} variants={variants}
          className="mb-6">
            <Logo />
          </motion.div>

          {/* TEXT */}
          <motion.h2
              transition={transition} variants={variants}
          className="mb-3 text-2xl font-extrabold md:text-3xl">
            Sudah memiliki produk kami?
          </motion.h2>

          <motion.p
              transition={transition} variants={variants}
          className="mb-8 max-w-md text-base text-muted-foreground">
            Verifikasi lisensi produk Anda untuk mengetahuinya.
          </motion.p>

          {/* CTA */}
          <motion.div
            transition={transition} variants={variants}
          >
            <Button asChild
              size="lg"
              className="gap-2 hover:scale-[1.02] transition-transform duration-200">
                <Link href="/verification">
                    Verifikasi lisensi
                </Link>
            </Button>
          </motion.div>

        </div>

      </motion.div>
    </section>
  )
}
