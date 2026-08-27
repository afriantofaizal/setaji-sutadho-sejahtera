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
    title: 'Peningkatan gambar dan video untuk analisis digital forensik',
    description:
      'Dirancang untuk meningkatkan kualitas, memperjelas detail, dan menganalisis video maupun gambar secara mendalam dengan tingkat akurasi dan presisi yang tinggi. Sistem ini terintegrasi dengan solusi perangkat keras yang telah dimodifikasi dan dioptimalkan, serta memanfaatkan teknologi terkini dan pemrosesan grafis berperforma tinggi untuk memastikan proses analisis yang cepat, stabil, dan andal, sehingga mampu mendukung kebutuhan operasional dan pengambilan keputusan secara efektif.',
    image: assets.intelligence_1,
  },
  {
    title:
      'Analitik video untuk deteksi ancaman waktu nyata dan efisiensi operasional',
    description:
      'Sistem Analitik Video adalah penyedia terkemuka di industri untuk solusi analitik video dan pembelajaran mendalam yang mengubah video menjadi sesuatu yang dapat dicari, dapat ditindaklanjuti, dan dapat diukur. Didukung oleh Tensor Video Analytics, platform ini dibangun di atas perpaduan unik antara Teknologi Penglihatan Komputer dan Kecerdasan Buatan (AI), memungkinkan perbaikan yang luar biasa dalam keselamatan, keamanan, dan efisiensi operasional dengan membuka potensi penuh dari sistem pengawasan video.',
    image: assets.intelligence_2,
  },
  {
    title:
      'CCTV monitoring system dengan deteksi ancaman yang cerdas dan otomatis',
    description:
      'Sistem perekaman digital kami menyediakan solusi CCTV ahli untuk lingkungan industri, komersial, dan residensial, mendukung operasi berskala besar di berbagai lokasi. Dengan mengintegrasikan pemantauan video dengan Kontrol Akses dan Pengenalan Wajah, kami meningkatkan keamanan dan efisiensi operasional. Solusi kami yang dapat diskalakan dan disesuaikan memenuhi standar tertinggi untuk pemantauan kesehatan, keselamatan, dan keamanan.',
    image: assets.intelligence_3,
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
    title: 'Solusi Biometrik',
    description: 'Autentikasi biometrik canggih dengan sidik jari, pengenalan wajah, dan teknologi multimodal.',
    href: '/solutions/biometric',
    align: 'left',
  },
  {
    title: 'Solusi Pengawasan',
    description: 'Solusi pengawasan terpadu yang menghadirkan pemantauan real-time dan keamanan andal.',
    href: '/solutions/surveillance',
    align: 'right',
  },
]

export function IntelligenceProductSolutions() {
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
            Solusi intelijen
          </motion.p>

          <motion.h3
              transition={transition} variants={variants}
          className="text-2xl font-semibold leading-snug md:text-3xl">
            Sistem analitik yang mengubah data menjadi wawasan untuk pengambilan keputusan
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
