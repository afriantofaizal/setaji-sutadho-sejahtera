'use client'

import { ContactCtaSection } from "../global/contact-cta-section"
import { motion, type Variants } from "framer-motion";
import BlurText from "@/src/components/ui/shadcn-io/blur-text";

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

const decorativeVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 1.5,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      delay: 0.5,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
}

export function AboutSection() {

  return (
    <section
      id="about"
      className="pt-48"
    >
      <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}

      className="mx-auto max-w-screen-2xl px-6 md:px-12 lg:px-24 xl:px-40">

        {/* ================= INTRO ================= */}
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <motion.p
                transition={transition} variants={variants}
            className="mb-4 text-sm font-medium text-orange-500">
              Tentang kami
            </motion.p>

            <BlurText
              text="Memberikan yang terbaik untuk semua pelanggan kami"
              delay={50}
              animateBy="words"
              direction="top"
              className="text-4xl font-extrabold leading-snug md:text-5xl"
            />

          </div>

          <motion.p
              transition={transition} variants={variants}
          className="text-base leading-relaxed text-muted-foreground">
            Berkomitmen untuk menghadirkan inovasi terbaik dari seluruh dunia dan
            menciptakan solusi yang dirancang khusus untuk memenuhi kebutuhan
            spesifik pelanggan. Dengan pendekatan yang bertujuan memberdayakan
            pengguna dalam mencapai tujuan mereka sekaligus meningkatkan standar
            layanan di berbagai industri. Mencakup berbagai bidang, seperti
            solusi maritim taktis, keamanan biometrik, pertempuran taktis, dan
            solusi intelijen. Dengan jaringan luas di pasar global dan
            kemampuan teknis yang teruji, setiap produk dan layanan yang
            disediakan selalu menjunjung kualitas terbaik serta didukung oleh
            standar layanan yang andal.
          </motion.p>
        </div>

        {/* ================= VISI ================= */}
        <div className="mt-56 text-center">
          <motion.p
              transition={transition} variants={variants}
          className="mb-4 text-xl font-semibold text-orange-500">
            Visi
          </motion.p>

          <motion.p
              transition={transition} variants={variants}
          className="mx-auto max-w-3xl text-base leading-relaxed text-muted-foreground">
            Menjadi mitra teknologi terpercaya dalam menghadirkan solusi keamanan
            dan operasional yang inovatif, andal, dan berkelanjutan untuk
            mendukung efisiensi bisnis di berbagai sektor.
          </motion.p>
        </div>

        {/* ================= MISI ================= */}
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            
        className="mt-32 flex gap-32 justify-between">
          {/* LEFT – DECORATIVE */}
          <motion.div 
              variants={decorativeVariants}

          className="relative hidden lg:flex items-center justify-center h-72 w-72 mx-auto">
            <div className="h-72 w-72 rounded-full bg-input/30" />
            <div className="absolute h-52 w-52 rounded-full bg-input/50" />
            <div className="absolute h-32 w-32 rounded-full bg-input/70" />
            <div className="absolute h-16 w-16 rounded-full bg-input" />
          </motion.div>

          {/* RIGHT – CONTENT */}
          <div className='w-full'>
            <motion.p
                transition={transition} variants={variants}
            className="mb-6 text-xl font-semibold text-orange-500">
              Misi
            </motion.p>
          
            <motion.ol
                transition={transition} variants={variants}
            className="space-y-4 text-base text-muted-foreground">
            {[
                'Menyediakan solusi keamanan dan teknologi terintegrasi yang efektif, presisi, dan sesuai dengan kebutuhan pelanggan.',
                'Menghadirkan inovasi berbasis teknologi mutakhir untuk meningkatkan efisiensi dan keandalan operasional.',
                'Membangun kepercayaan melalui layanan profesional, transparan, dan berorientasi pada kepuasan pelanggan.',
                'Mendukung transformasi digital dengan solusi yang aman, mudah diimplementasikan, dan berkelanjutan.',
                'Menjalin kolaborasi strategis dengan berbagai pihak untuk menghasilkan solusi yang bernilai dan berdampak nyata.',
            ].map((item, index) => (
                <li key={index} className="flex gap-4">
                <span>
                    {index + 1}.
                </span>
                <span>{item}</span>
                </li>
            ))}
            </motion.ol>

          </div>
        </motion.div>

        {/* ================= CLOSING ================= */}
        <div className="mt-24 text-center">
          <motion.p
              transition={transition} variants={variants}
          className="mx-auto max-w-4xl leading-relaxed text-muted-foreground">
            Berkomitmen untuk mendukung kebijakan dan program pemerintah dalam
            bidang ekonomi dan pembangunan nasional, dengan fokus khusus pada
            sektor industri telekomunikasi, elektronika, dan informatika, dengan
            selalu memperhatikan prinsip-prinsip yang berlaku di seluruh aspek
            operasional perusahaan.
          </motion.p>
        </div>

      </motion.div>


        {/* ================= CLOSING ================= */}
        <div className="mt-32">
            <ContactCtaSection />
        </div>

    </section>
  )
}
