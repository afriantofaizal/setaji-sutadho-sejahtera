'use client'

import Image, { type StaticImageData } from 'next/image'
import { ArrowRight, ArrowLeft, Info } from 'lucide-react'
import Link from 'next/link'
import assets from '@/src/assets/assets'
import { cn } from '@/src/lib/utils'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/src/components/ui/popover"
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

/* ----------------------------------
 * USE CASE DATA
 * ---------------------------------- */
interface UsecaseItem {
  title: string
  description: string
  image: StaticImageData
}

const usecases: UsecaseItem[] = [
  {
    title: 'Sistem pengenalan biometrik dan analisis deteksi yang ditingkatkan',
    description:
      'Solusi canggih untuk mendeteksi dan mengidentifikasi individu secara real-time dari foto dan video digital. Dengan memanfaatkan teknologi pengenalan wajah terbaru, serta membandingkan fitur wajah dengan basis data komprehensif untuk memberikan hasil yang cepat dan akurat. Solusi ini memiliki keunggulan dalam mendeteksi banyak wajah secara bersamaan, terintegrasi langsung dengan video, serta mengidentifikasi tersangka dari daftar pantauan penting, seperti basis data kejahatan dan larangan terbang.',
    image: assets.biometric_1,
  },
  {
    title:
      'Kontrol akses untuk keamanan real-time yang ditingkatkan dan efisiensi operasional',
    description:
      'Dirancang untuk menghadirkan keamanan real-time yang lebih tinggi sekaligus meningkatkan efisiensi operasional. Sistem ini memungkinkan pengelolaan dan pemantauan akses secara terpusat, memastikan hanya pihak berwenang yang dapat mengakses area tertentu. Didukung teknologi terkini dan integrasi dengan sistem keamanan lainnya, solusi ini membantu mendeteksi serta merespons potensi ancaman secara cepat, sekaligus menyederhanakan proses operasional agar lingkungan kerja tetap aman, tertib, dan produktif.',
    image: assets.biometric_2,
  },
  {
    title:
      'Sistem waktu dan kehadiran karyawan dengan teknologi biometrik',
    description:
      'Sistem waktu dan kehadiran berbasis teknologi biometrik dirancang untuk memberikan pencatatan kehadiran yang akurat, aman, dan efisien. Dengan memanfaatkan identifikasi biometrik seperti sidik jari dan pengenalan wajah, sistem ini mampu meminimalkan kecurangan serta memastikan data kehadiran tercatat secara valid dan real-time, sekaligus membantu perusahaan memantau jam kerja, keterlambatan, lembur, dan produktivitas karyawan secara lebih terstruktur melalui fitur pelaporan dan integrasi dengan sistem manajemen SDM.',
    image: assets.biometric_3,
  },
]

/* ----------------------------------
 * NAVIGATION DATA
 * ---------------------------------- */
type NavAlign = 'left' | 'right'

interface NavCard {
  title: string
  description: string
  href: string
  align?: NavAlign
}

const navItems: NavCard[] = [
  {
    title: 'Solusi Intelijen',
    description: 'Sistem analitik andal yang mengubah data menjadi wawasan untuk pengambilan keputusan.',
    href: '/solutions/intelligence',
    align: 'right',
  },
]

export function BiometricProductSolutions() {
  const isSingleItem = navItems.length === 1
  const isTwoItems = navItems.length === 2

  return (
    <section className="relative py-32">
      <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}

      className="mx-auto max-w-7xl px-6 md:px-12 lg:px-24 xl:px-40">   

        {/* Header */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <motion.p
              transition={transition} variants={variants}
          className="mb-3 text-sm font-medium text-orange-500">
            Solusi biometrik
          </motion.p>

          <motion.h3
              transition={transition} variants={variants}
          className="text-2xl font-semibold leading-snug md:text-3xl">
            Autentikasi biometrik canggih dengan sidik jari, pengenalan wajah,
            dan teknologi multimodal
          </motion.h3>
        </div>

        {/* product solution + trigger */}
        <div className="grid gap-8 lg:gap-12 md:grid-cols-2">
          {usecases.map((item, index) => (
            <motion.article
              key={index}
              transition={transition} variants={variants}

              className={cn(
                'group rounded-2xl border bg-linear-to-b from-accent/50 to-accent p-5 transition hover:shadow-md'
              )}
            >
              {/* Image */}
              <div className="relative mb-5 aspect-16/10 overflow-hidden rounded-sm bg-muted">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  priority={index === 0}
                />

                <Popover>
                  <PopoverTrigger asChild>
                      <div className='absolute right-3 top-3
                        rounded-sm bg-muted/60 p-2 backdrop-blur-sm
                        opacity-0 translate-y-1
                        transition-all duration-200 delay-75
                        group-hover:opacity-100
                        group-hover:translate-y-0'>
                          <Info className="h-4 w-4" />
                      </div>
                  </PopoverTrigger>
                  <PopoverContent>
                    <p className="text-sm">{item.title}</p>
                  </PopoverContent>
                </Popover>
                
              </div>

              {/* Content */}
              <h3 className="mb-2 text-lg font-semibold leading-snug">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </motion.article>
          ))}
          
          {/* Pagination */}
          <nav
            aria-label="Page navigation"
            className={cn(
              'md:col-span-2 mt-16 grid gap-6',
            isTwoItems ? 'md:grid-cols-2' : 'grid-cols-1'
            )}
          >
            {navItems.map((item) => {
                const align = item.align ?? 'left'
                const isRight = align === 'right'
                const Icon = isRight ? ArrowRight : ArrowLeft

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group block h-full"
                  >
                    <div
                      className={cn(
                        'flex h-full items-center gap-4 rounded-xl border p-6 transition-colors hover:bg-card/50',
                        isSingleItem && isRight && 'flex-row-reverse text-right'
                      )}
                    >
                      {/* ICON */}
                      <Icon
                        className={cn(
                          'h-4 w-4 shrink-0 text-muted-foreground transition-transform',
                          isRight
                            ? 'group-hover:translate-x-1'
                            : 'group-hover:-translate-x-1'
                        )}
                      />

                      {/* TEXT */}
                      <div className="flex-1">
                        <p className="text-sm font-semibold">
                          {item.title}
                        </p>
                        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Link>
                )
              })}
          </nav>
        </div>

      </motion.div>
    </section>
  )
}
