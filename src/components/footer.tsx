'use client'

import * as React from 'react'
import Image from 'next/image'
import { useTheme } from 'next-themes'
import { Mail, MapPinHouse, Phone } from 'lucide-react'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuLink,
} from "@/src/components/ui/navigation-menu"
import assets from '@/src/assets/assets'
import { motion, useInView, type Variants } from "framer-motion";
import { TextRevealButton } from './ui/shadcn-io/text-reveal-button'
import Link from 'next/link'

/* ----------------------------------
 * MOTION STAGGER
 * ---------------------------------- */
const gridVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.20,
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

/* ----------------------------- LOGO (SHARED) ----------------------------- */

const FooterLogo: React.FC = () => {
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
      src={
        resolvedTheme === 'dark'
          ? assets.logo_dark
          : assets.logo_light
      }
      alt="Logo"
      height={56}
      priority
      draggable={false}
    />
  )
}

/* ----------------------------- TYPES ----------------------------- */

interface FooterLinkItem {
  title: string
  href: string
}

interface FooterLinkGroup {
  title: string
  items: FooterLinkItem[]
}

/* ----------------------------- DATA ----------------------------- */

const LINKS: FooterLinkGroup[] = [
  {
    title: 'Perusahaan',
    items: [
      { title: 'Home', href: '/' },
      { title: 'Tentang kami', href: '/about' },
      { title: 'Kontak', href: '/contact' },
    ],
  },
  {
    title: 'Solusi',
    items: [
      { title: 'Biometrik', href: '/solutions/biometric' },
      { title: 'Intelijen', href: '/solutions/intelligence' },
      { title: 'Pengawasan', href: '/solutions/surveillance' },
      { title: 'EO/IR', href: '/solutions/eo-ir' },
    ],
  },
]

const YEAR: number = new Date().getFullYear()

const footerNavLink =
  "text-sm text-muted-foreground transition-colors hover:text-foreground"


/* ----------------------------- FOOTER ----------------------------- */

const Footer: React.FC = () => {

  const ref = React.useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-80px",
  });

  return (
    <footer className="w-full">

      {/* TOP */}
      <div className="border-t mx-auto px-6 md:px-12 lg:px-24 xl:px-40 py-20 space-y-20 bg-linear-to-b from-primary-foreground to-primary-foreground/50">

        <motion.div
            ref={ref}
            variants={gridVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}

        className="flex flex-col gap-12 md:flex-row md:justify-between md:gap-24">

          {/* LEFT */}
          <motion.div
            transition={transition} variants={variants}

            className='flex flex-col gap-12 max-w-lg'
          >
            <div className='flex flex-col gap-4'>
                <FooterLogo />
                <p className="text-sm">
                    Kami bermitra dengan Anda untuk meningkatkan operasional 
                    dan mencapai integrasi keamanan yang lancar melalui solusi biometrik dan intelijen mutakhir.
                </p>
            </div>

            {/* PERUSAHAAN & SOLUSI */}
            {LINKS.map(({ title, items }) => (
            <div key={title} className="space-y-3">
                <p className="text-sm font-semibold text-muted-foreground">{title}</p>

                <NavigationMenu>
                    <NavigationMenuList className="flex flex-wrap items-start justify-start">
                        {items.map(({ title, href }, index) => (
                        <NavigationMenuItem
                            key={title}
                            className="flex items-center"
                        >
                            <NavigationMenuLink
                                href={href}>
                                {title}
                            </NavigationMenuLink>

                            {/* Divider line (kecuali item terakhir) */}
                            {index !== items.length - 1 && (
                            <span className="mx-2 h-4 w-px bg-border" />
                            )}
                        </NavigationMenuItem>
                        ))}
                    </NavigationMenuList>
                </NavigationMenu>
            </div>
            ))}

          </motion.div>

          {/* RIGHT */}
          <motion.div
            transition={transition} variants={variants}

            className="flex flex-col max-w-sm">

            {/* CONTACT US */}
            <div className="flex flex-col gap-6">
              
              <p className="text-lg font-semibold">Hubungi kami</p>

              <div className="space-y-6">

                <div className="flex items-start gap-4">
                  <MapPinHouse className="h-5 w-5 shrink-0" />
                  <div className="text-sm space-y-1">
                    <p className="font-semibold">Alamat</p>
                        <p className="text-muted-foreground">
                            Ruko Duta Garden Square Blok G no. 03 Kel, Jutu Mudi Kec. Benda Kota Tangerang
                        </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="h-5 w-5 shrink-0" />
                  <div className="text-sm space-y-1">
                    <p className="font-semibold">Email</p>
                      <a
                        href="mailto:contact@setajisutadhosejahtera.id?subject=Permintaan%20Informasi"
                        className="text-muted-foreground hover:text-foreground"
                      >
                        contact@setajisutadhosejahtera.id
                      </a>
                  </div>
                </div>

              </div>
              <div className="pt-8 w-full flex">
                <Link href='/'>
                  <TextRevealButton text="setaji_sutadho_sejahtera" />
                </Link>
              </div>
            </div>
          </motion.div>

        </motion.div>

      </div>
    
      {/* BOTTOM */}
      <div
        className="border-t bg-muted p-5 items-center justify-center"
      >
        <p className="whitespace-nowrap text-center text-xs text-muted-foreground">
          © {YEAR} Setaji Sutadho Sejahtera.  All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
