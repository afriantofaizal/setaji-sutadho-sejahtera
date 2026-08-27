'use client';

import * as React from 'react';
import { HexagonBackground } from '@/src/components/ui/shadcn-io/hexagon-background';
import { Button } from '@/src/components/ui/button';
import { Field, FieldGroup, FieldSet, FieldLegend, FieldDescription, FieldSeparator } from '../../components/ui/field';
import { Input } from '../../components/ui/input';
import Image from 'next/image'
import assets from '@/src/assets/assets'
import { useTheme } from 'next-themes'
import { motion, type Variants } from "framer-motion";

/* ----------------------------- LOGO (SHARED) ----------------------------- */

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
      src={
        resolvedTheme === 'dark'
          ? assets.logo_dark
          : assets.logo_light
      }
      alt="Logo"
      height={32}
      priority
      draggable={false}
    />
  )
}

/* ----------------------------------
 * MOTION SCALE
 * ---------------------------------- */
export const scaleInVariant: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

export default function LicenseVerification() {

    return (
        <section id='verification' className='relative w-full overflow-hidden '>
            <HexagonBackground
                    hexagonSize={75}
                    hexagonMargin={3}
                    className="absolute inset-0 z-0 mask-b-from-20% mask-b-to-80%"
                />
            <div className='relative z-10 min-h-screen flex flex-col gap-16 items-center justify-center px-6 py-6 lg:py-12 mx-auto pointer-events-none'>
                <motion.div
                    variants={scaleInVariant}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    
                className='rounded-lg border bg-linear-to-b from-accent/50 to-accent p-8 mx-auto w-full max-w-md pointer-events-auto'>
                    <form>
                        <FieldSet>
                            <FieldLegend>
                                Verifikasi lisensi
                            </FieldLegend>
                            <FieldDescription>
                                Masukkan license key Anda di bawah ini dan tekan tombol cek lisensi untuk verifikasi.
                            </FieldDescription>
                            <FieldGroup>
                                <Field>
                                    <Input id='verification' type='text' placeholder='Masukkan license key'  />
                                </Field>
                                <Field orientation="horizontal">
                                    <Button
                                        type="submit"
                                        className="w-full gap-2 hover:scale-[1.02] transition-transform duration-200" >
                                            Cek lisensi
                                    </Button>
                                </Field>
                            </FieldGroup>
                            <FieldSeparator />
                            <div className='flex flex-col gap-2 items-center'>
                                <p className='text-xs text-muted-foreground'>Powered by</p>
                                <Logo />
                            </div>
                        </FieldSet>
                    </form>
                </motion.div>
            </div>
        </section>
    )
}