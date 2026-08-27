"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"

import {
  contactSchema,
  type ContactFormValues,
} from "@/src/lib/validations/contact"

import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldSet,
} from "@/src/components/ui/field"

import { Loader, Mail, MapPinHouse, Phone, Send } from "lucide-react"
import { Button } from "@/src/components/ui/button"
import { Input } from "@/src/components/ui/input"
import { Textarea } from "@/src/components/ui/textarea"
import BlurText from "@/src/components/ui/shadcn-io/blur-text"
import { motion, type Variants } from "framer-motion";
import { AspectRatio } from '@radix-ui/react-aspect-ratio'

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

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xpqaokge" // ← ID

export function ContactSection() {
    const [isSubmitting, setIsSubmitting] = useState(false)

    const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      message: "",
    },
  })

      const onSubmit = async (values: ContactFormValues) => {
          setIsSubmitting(true)
      
          try {
            const res = await fetch(FORMSPREE_ENDPOINT, {
              method: "POST",
              headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                ...values,
                _gotcha: "",
              }),
            })
      
            if (!res.ok) {
              throw new Error("Gagal mengirim pesan")
            }
      
            toast.success("Pesan berhasil dikirim 🚀")
            form.reset()
          } catch (error) {
            toast.error("Terjadi kesalahan, silakan coba lagi")
          } finally {
            setIsSubmitting(false)
          }
        }

  return (
    <section className="py-32">
      <div className="mx-auto px-6 md:px-12 lg:px-24 xl:px-40">
        <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}

        className="grid gap-16 lg:grid-cols-2">

          {/* LEFT CONTENT */}
          <div className="flex flex-col gap-20 justify-center">

            <BlurText
              text="Untuk pertanyaan apa pun,
              atau sekedar untuk menyapa, hubungi kami 👋"
              delay={20}
              animateBy="words"
              direction="top"
              className="text-3xl font-extrabold leading-tight md:text-4xl"
            />

            {/* CONTACT US */}
            <div className="flex flex-col gap-4 max-w-md">
              <div className="space-y-6">

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={transition} variants={variants}
                className="flex items-start gap-4">
                  <MapPinHouse className="h-5 w-5 text-orange-500 shrink-0" />
                  <div className="text-base space-y-1">
                    <p className="font-semibold">Alamat</p>
                      <p className="text-muted-foreground">
                          Ruko Duta Garden Square Blok G no. 03 Kel, Jutu Mudi Kec. Benda Kota Tangerang
                      </p>
                  </div>
                </motion.div>

                <motion.div
                    transition={transition} variants={variants}
                className="flex items-start gap-4">
                  <Mail className="h-5 w-5 text-orange-500 shrink-0" />
                  <div className="text-base space-y-1">
                    <p className="font-semibold">Email</p>
                      <a
                        href="mailto:contact@setajisutadhosejahtera.id?subject=Permintaan%20Informasi"
                        className="text-muted-foreground hover:text-foreground"
                      >
                        contact@setajisutadhosejahtera.id
                      </a>
                  </div>
                </motion.div>

              </div>
            </div>
          </div>

          {/* RIGHT FORM */}
          <motion.div
              variants={scaleInVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              
          className="rounded-lg border bg-linear-to-b from-accent/50 to-accent p-8 mx-auto w-full">

            <div className="mb-6">
              <h3 className="text-xl font-bold">
                Hubungi kami
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Kirimkan pesan kepada kami dan kami akan menghubungi Anda kembali
                dalam waktu 24 jam.
              </p>
            </div>
            
            <form onSubmit={form.handleSubmit(onSubmit)}>
              {/* Honeypot anti-spam */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ display: "none" }}
              />
              <FieldSet className="mt-6">
                  <FieldGroup>

                      <div className="grid gap-4 md:grid-cols-2">
                          {/* NAME */}
                          <Field>
                              <FieldLabel htmlFor='name'>Nama Lengkap</FieldLabel>
                              <Input {...form.register("name")} id="name" type="text" placeholder="Masukkan nama lengkap" required />
                              <FieldError>{form.formState.errors.name?.message}</FieldError>
                          </Field>

                          {/* EMAIL */}
                          <Field>
                              <FieldLabel htmlFor='email'>Email</FieldLabel>
                              <Input {...form.register("email")} id="email" type="email" placeholder="Masukkan email" required />
                              <FieldError>{form.formState.errors.email?.message}</FieldError>
                          </Field>
                      </div>

                      <div className="grid gap-4 md:grid-cols-2">
                          {/* TELEPON */}
                          <Field>
                              <FieldLabel htmlFor='phone'>Telepon</FieldLabel>
                              <Input {...form.register("phone")} id="phone" type="tel" inputMode="numeric" placeholder="08xxxxxxxxxx" required />
                              <FieldError>{form.formState.errors.phone?.message}</FieldError>
                          </Field>

                          {/* PERUSAHAAN */}
                          <Field>
                              <FieldLabel htmlFor='company'>Perusahaan</FieldLabel>
                              <Input {...form.register("company")} id="company" type="text" placeholder="Masukkan nama perusahaan" />
                              <FieldError>{form.formState.errors.company?.message}</FieldError>
                          </Field>
                      </div>

                      <div>
                          {/* PESAN */}
                          <Field>
                              <FieldLabel htmlFor='message'>Pesan</FieldLabel>
                              <Textarea {...form.register("message")} id="message" placeholder="Tulis pesan" className="h-32" required />
                              <FieldError>{form.formState.errors.message?.message}</FieldError>
                          </Field>
                      </div>
                      <Field orientation="horizontal">
                          <Button
                              type="submit"
                              disabled={isSubmitting}
                              className="gap-2 hover:scale-[1.02] transition-transform duration-200"
                          >
                              {isSubmitting ? (
                                  <>
                                  <Loader className="h-4 w-4 animate-spin" />
                                  Mengirim...
                                  </>
                              ) : (
                                  <>
                                  <Send className="h-4 w-4" />
                                  Kirim pesan
                                  </>
                              )}
                          </Button>
                      </Field>
                      
                      <FieldDescription>
                          Kami menghargai privasi Anda. Informasi yang Anda berikan akan
                          digunakan hanya untuk menanggapi pertanyaan Anda.
                      </FieldDescription>
                      
                  </FieldGroup>
              </FieldSet>
            </form>
            
          </motion.div>

        </motion.div>

        {/* MAP */}
        <motion.div
          transition={transition} variants={variants}

          className="mt-32 overflow-hidden rounded-lg border w-full">

            <AspectRatio ratio={ 16/9 }>
              <iframe
                title="Lokasi Setaji Sutadho Sejahtera"
                src="https://maps.google.com/maps?width=600&height=400&hl=en&q=Ruko%20Duta%20Garden%20Square%20Blok%20G%20no.%2003%20Kel%2C%20Jutu%20Mudi%20Kec.%20Benda%20Kota%20Tangerang&t=&z=14&ie=UTF8&iwloc=B&output=embed"
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </AspectRatio>

        </motion.div>
      </div>
    </section>
  )
}
