"use client";

import * as React from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/src/components/ui/dialog";

import { Loader, Send } from "lucide-react"
import { Button } from "@/src/components/ui/button"
import { Input } from "@/src/components/ui/input"
import { Textarea } from "@/src/components/ui/textarea"
import { useState } from "react";
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { useEffect } from "react";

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
import { usePathname } from "next/navigation";


const FORMSPREE_ENDPOINT = "https://formspree.io/f/xpqaokge" // ← ID

export function ContactDialog({
    children, 
}: {
    children: React.ReactNode
}) {
    const [open, setOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false)

    const pathname = usePathname();

    useEffect(() => {
        setOpen(false);
    }, [pathname]);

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
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild >
                    {children}
                </DialogTrigger>
                <DialogContent className="sm:max-w-lg bg-linear-to-b from-accent/50 to-accent">
                    <DialogHeader>
                        <DialogTitle>Hubungi kami</DialogTitle>
                        <DialogDescription>
                            Kirimkan pesan kepada kami dan kami akan menghubungi Anda kembali dalam waktu 24 jam.
                        </DialogDescription>
                    </DialogHeader>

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
                </DialogContent>
            </Dialog>
        )
}