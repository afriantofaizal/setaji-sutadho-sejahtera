'use client'

import Image, { type StaticImageData } from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowLeft, Info } from 'lucide-react'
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
    title: 'Identifikasi kendaraan secara Rreal-time untuk keamanan yang ditingkatkan',
    description:
      'Automatic Number Plate Recognition (ANPR) merupakan solusi canggih yang dirancang untuk meningkatkan keamanan, memperlancar kontrol akses, dan mengoptimalkan manajemen lalu lintas. Sistem ini secara otomatis menangkap dan menganalisis plat nomor kendaraan secara real-time, memungkinkan identifikasi serta pelacakan kendaraan secara cepat saat masuk atau keluar area tertentu, sekaligus mendukung pengelolaan kendaraan yang lebih efisien, akurat, dan terkontrol.',
    image: assets.surveillance_1,
  },
  {
    title:
      'Pelacakan lokasi untuk pemantauan pergerakan real-time',
    description:
      'Sistem Pelacakan Pergerakan Area yang didukung oleh teknologi Bluetooth Low Energy (BLE) adalah solusi nirkabel canggih yang dirancang untuk pelacakan waktu nyata orang, perangkat, dan aset di dalam lingkungan tertutup. Teknologi BLE memungkinkan pemantauan yang akurat dan efisien tanpa memerlukan kabel yang luas atau infrastruktur yang kompleks. Dengan memanfaatkan jaringan beacon BLE, sensor, dan penerima, sistem ini mentransmisikan sinyal radio untuk melacak dan memperbarui lokasi objek secara waktu nyata.',
    image: assets.surveillance_2,
  },
  {
    title:
      'Akses pengunjung dengan manajemen yang seamless, aman, dan real-time',
    description:
      'Sistem Pendaftaran Pengunjung Digital menawarkan pendekatan mutakhir untuk mengelola akses tamu, memberikan organisasi cara yang mulus, aman, dan efisien dalam menangani proses pendaftaran pengunjung. Sistem inovatif ini memungkinkan pelacakan dan pendaftaran pengunjung secara real-time, meningkatkan tingkat keamanan sekaligus efisiensi operasional, serta mendukung pengelolaan data tamu yang lebih tertata dan mudah diakses.',
    image: assets.surveillance_3,
  },
  {
    title:
      'Manajemen inventaris yang efisien, akurat, dan otomatis',
    description:
      'Sistem manajemen dan pemantauan inventaris dirancang untuk merevolusi cara bisnis mengelola dan melacak inventaris mereka secara real-time. Solusi canggih ini memanfaatkan teknologi mutakhir untuk memberikan kontrol inventaris otomatis yang mulus, memastikan akurasi dan efisiensi yang optimal. Dengan pelacakan real-time, bisnis dapat memantau tingkat inventaris, lokasi, dan pergerakan dengan mudah, mengurangi risiko kehabisan stok, kelebihan stok, dan aset yang salah tempat.',
    image: assets.surveillance_4,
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
    align: 'left',
  },
  {
    title: 'Solusi EO/IR',
    description: 'Solusi EO/IR (Electro-Optical and Infrared) canggih untuk pengawasan, pengintaian, dan kesadaran presisi.',
    href: '/solutions/eo-ir',
    align: 'right',
  },
]

export function SurveillanceProductSolutions() {
  const isSingleItem = navItems.length === 1
  const isTwoItems = navItems.length === 2

  return (
    <section className="relative py-32">
      <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}

      className="mx-auto max-w-7xl md:px-12 lg:px-24 xl:px-40 px-6">

        {/* Header */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <motion.p
              transition={transition} variants={variants}

          className="mb-3 text-sm font-medium text-orange-500">
            Solusi pengawasan
          </motion.p>

          <motion.h3
              transition={transition} variants={variants}
          className="text-2xl font-semibold leading-snug md:text-3xl">
            Solusi pengawasan terpadu yang menghadirkan pemantauan real-time dan keamanan andal
          </motion.h3>

        </div>

        {/* Grid */}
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
                        isTwoItems && isRight && 'flex-row-reverse text-right'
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
