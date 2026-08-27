'use client';
import * as React from 'react';
import { HexagonBackground } from '@/src/components/ui/shadcn-io/hexagon-background';
import { Button } from '../../components/ui/button';
import { Send, ArrowUpRight, ShieldCheck, Users, Zap, ChevronRight } from 'lucide-react';
import { Announcement, AnnouncementTag, AnnouncementTitle } from '../../components/ui/shadcn-io/announcement';
import Link from 'next/link'
import { motion, type Variants } from "framer-motion";
import { ContactDialog } from '@/src/sections/global/contact-dialog';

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

const text = 'Tingkatkan efisiensi bisnis dengan teknologi yang tepat'

const Hero: React.FC = () => {

    const words = text.split(" ");  

    return (
        <motion.section 
            variants={gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}

        id='hero'
        className='relative w-full overflow-hidden'>
            <HexagonBackground
                hexagonSize={75}
                hexagonMargin={3}
                className="absolute inset-0 z-0 mask-b-from-20% mask-b-to-80%"
            />
                <div className='relative z-10 min-h-screen flex flex-col gap-16 items-center justify-center px-6 py-6 lg:py-12 pointer-events-none'>

                    {/* TEXT */}
                    <div className="items-center text-center gap-8 flex flex-col mt-20">
                        <motion.div 
                            transition={transition} variants={variants}
                        >

                        <Link href='/verification'>
                            <Announcement className='pointer-events-auto hover:scale-105'>
                                <AnnouncementTag>Pembaruan terkini</AnnouncementTag>
                                    <AnnouncementTitle>
                                        Verifikasi lisensi
                                        <ArrowUpRight className="shrink-0 text-muted-foreground" size={16} />
                                    </AnnouncementTitle>
                            </Announcement>
                        </Link>
                            
                        </motion.div>
                        
                        <h1 className="font-extrabold text-4xl xl:text-5xl max-w-4xl leading-snug">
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

                            className='text-lg text-muted-foreground max-w-3xl'>
                            Kami bermitra dengan Anda untuk meningkatkan operasional dan mencapai integrasi keamanan yang lancar melalui solusi biometrik dan intelijen mutakhir.
                        </motion.p>

                    </div>

                    {/* CTA */}
                    <motion.div transition={transition} variants={variants}
                        className="mb-12 flex w-full flex-col gap-4 sm:flex-row md:justify-center pointer-events-auto">
                        <Button asChild
                            size="lg"
                            className="w-full md:w-auto hover:scale-[1.02] transition-transform duration-200"
                        >
                            <Link href="/solutions/biometric">
                                Mulai pelajari
                                <ChevronRight className="h-4 w-4" />
                            </Link>
                        </Button>

                        {/* TRIGGER CONTACT DIALOG DISINI */}
                        <ContactDialog>
                            <motion.div whileHover={{ scale: 1.02 }}>
                                <Button 
                                    variant="ghost"
                                    size="lg"
                                    className="w-full md:w-auto">
                                        <Send />
                                    Hubungi kami
                                </Button>
                            </motion.div>
                        </ContactDialog>

                    </motion.div>

                    {/* STATS */}
                    <motion.div transition={transition} variants={variants}
                     className="mx-auto max-w-3xl rounded-lg border bg-linear-to-b from-accent/50 to-accent px-6 md:px-8 py-6 md:py-12 w-full pointer-events-auto">
                        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border/50">

                            {/* ITEM 1 */}
                            <div className="flex flex-col items-center text-center gap-4 px-6 py-6 md:py-0">
                                <Zap className="text-orange-500" />
                                <div className='flex flex-col items-center gap-1'>
                                    <span className="font-semibold text-xl">Secepat kilat</span>
                                    <p className="text-sm text-muted-foreground">
                                        Kecepatan dan performa
                                    </p>
                                </div>
                            </div>

                            {/* ITEM 2 */}
                            <div className="flex flex-col items-center text-center gap-4 px-6 py-6 md:py-0">
                                <ShieldCheck className="text-orange-500" />
                                <div className='flex flex-col items-center gap-1'>
                                    <span className="font-semibold text-xl">Jaminan aman</span>
                                    <p className="text-sm text-muted-foreground">
                                        Keamanan tingkat super
                                    </p>
                                </div>
                            </div>

                            {/* ITEM 3 */}
                            <div className="flex flex-col items-center text-center gap-4 px-6 py-6 md:py-0">
                                <Users className="text-orange-500" />
                                <div className='flex flex-col items-center gap-1'>
                                    <span className="font-semibold text-xl">Tim solid</span>
                                    <p className="text-sm text-muted-foreground">
                                        Berkolaborasi dengan lancar
                                    </p>
                                </div>

                            </div>

                        </div>
                    </motion.div>
                    
                </div>
        </motion.section>
    )
}

export default Hero