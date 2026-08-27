'use client'

import * as React from 'react'
import Image from 'next/image'
import { useTheme } from 'next-themes'
import { Fingerprint, Lightbulb, Cctv, Binoculars, ShieldCheck, Menu, X } from 'lucide-react'

import { Button } from '@/src/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuLink,
} from '@/src/components/ui/navigation-menu'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/src/components/ui/accordion'

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/src/components/ui/popover'

import {
  ThemeToggleButton,
  useThemeTransition,
} from '@/src/components/ui/shadcn-io/theme-toggle-button'

import assets from '@/src/assets/assets'
import { cn } from '@/src/lib/utils'
import Link from 'next/link'

/* ----------------------------- LOGO (SAFE) ----------------------------- */

const Logo: React.FC = () => {
  const { resolvedTheme } = useTheme()

  if (!resolvedTheme) {
    return <div className="h-10 w-32" />
  }

  return (
    <Image
      src={resolvedTheme === 'dark' ? assets.logo_dark : assets.logo_light}
      alt="Logo"
      height={40}
      priority
    />
  )
}

const LogoOnly: React.FC = () => {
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
      height={56}
      priority
      draggable={false}
    />
  )
}

/* ----------------------------- TYPES ----------------------------- */

export interface Navbar01NavLink {
  href: string
  label: string
}

export interface Navbar01Props
  extends React.HTMLAttributes<HTMLElement> {
  logoHref?: string
  verificationHref?: string
  navigationLinks?: Navbar01NavLink[]
  ctaText?: string
  onCtaClick?: () => void
}

const defaultNavigationLinks: Navbar01NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'Tentang kami' },
  { href: '/contact', label: 'Kontak' },
]

/* ----------------------------- NAVBAR ----------------------------- */

const navLink =
  'inline-flex items-center px-4 text-sm font-medium'

const mobileLink = 'rounded-md px-3 py-2 text-sm hover:bg-accent'

type FeatureItem = {
  icon: React.ReactNode
  label: string
  description: string
  href?: string
}

const FEATURES: FeatureItem[] = [
  {
    icon: <Fingerprint className='text-base' />,
    href: '/solutions/biometric',
    label: 'Solusi Biometrik',
    description: 'Autentikasi biometrik canggih dengan sidik jari, pengenalan wajah, dan teknologi multimodal.',
  },
  {
    icon: <Lightbulb className='text-base' />,
    href: '/solutions/intelligence',
    label: 'Solusi Inteligen',
    description: 'Sistem analitik andal yang mengubah data menjadi wawasan untuk pengambilan keputusan.',
  },
  {
    icon: <Cctv className='text-base' />,
    href: '/solutions/surveillance',
    label: 'Solusi Pengawasan',
    description:'Solusi pengawasan terpadu yang menghadirkan pemantauan real-time dan keamanan andal.',
  },
  {
    icon: <Binoculars className='text-base' />,
    href: '/solutions/eo-ir',
    label: 'Solusi EO/IR',
    description:'Solusi EO/IR canggih untuk pengawasan, pengintaian, dan kesadaran presisi.',
  },
]

export const Navbar01 = React.forwardRef<
  HTMLElement,
  Navbar01Props
>(function Navbar01(
  {
    className,
    logoHref = '/',
    verificationHref = '/verification',
    navigationLinks = defaultNavigationLinks,
    ctaText = 'Verifikasi lisensi',
    onCtaClick,
    ...props
  },
  ref
) {
  /* ✅ HOOK ORDER AMAN */
  const [mounted, setMounted] = React.useState(false)
  const { theme, setTheme } = useTheme()
  const { startTransition } = useThemeTransition()
  const [menuOpen, setMenuOpen] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  React.useEffect(() => {
    const handler = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false)
      }
    }
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

const toggleTheme = () => {
  startTransition(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  })
}

  if (!mounted) {
    return <header className="h-16 border-b bg-background" />
  }

  return (

    <header
      ref={ref}
      className={cn(
        'sticky top-0 z-50 w-full border-b border-b-border/50 bg-background/80 backdrop-blur-xl transition-colors',
        className
      )}
      {...props}
    >
      <div className="mx-auto flex h-16 max-w-screen-2xl items-center justify-between px-6 md:px-12 lg:px-24 xl:px-40">
        {/* LEFT */}
        <div className="flex items-center gap-4">
          {/* 🔥 MOBILE HAMBURGER */}
          <div className="md:hidden">
            <Popover open={menuOpen} onOpenChange={setMenuOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative h-9 w-9"
                  aria-label="Toggle navigation menu"
                  aria-expanded={menuOpen}
                  aria-controls="mobile-navigation"
                >
                  {/* HAMBURGER ICON */}
                  <Menu
                    aria-hidden="true"
                    className={cn(
                      'absolute h-5 w-5 transition-all duration-200',
                      menuOpen
                        ? 'rotate-90 scale-0 opacity-0'
                        : 'rotate-0 scale-100 opacity-100'
                    )}
                  />

                  {/* CLOSE ICON */}
                  <X
                    aria-hidden="true"
                    className={cn(
                      'absolute h-5 w-5 transition-all duration-200',
                      menuOpen
                        ? 'rotate-0 scale-100 opacity-100'
                        : '-rotate-90 scale-0 opacity-0'
                    )}
                  />
                </Button>
              </PopoverTrigger>

              <PopoverContent
                id="mobile-navigation"
                align="start"
                className="w-72 p-2"
              >
                <nav className="flex flex-col gap-1">

                  <Link href="/" onClick={() => setMenuOpen(false)} className={mobileLink}>
                    Home
                  </Link>

                  {/* SOLUSI (ACCORDION) */}
                  <Accordion type="single" collapsible>
                    <AccordionItem value="solutions" className="border-none">
                      <AccordionTrigger className="px-3 py-2 text-sm font-medium">
                        Solusi
                      </AccordionTrigger>

                      <AccordionContent>
                        <div className="flex flex-col gap-1 pl-3">
                          {FEATURES.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href ?? "#"}
                              onClick={() => setMenuOpen(false)}
                              className="rounded-md px-3 py-2 text-sm hover:bg-accent"
                            >
                              {item.label}
                            </Link>
                          ))}

                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>

                  <Link href="/about" onClick={() => setMenuOpen(false)} className={mobileLink}>
                    Tentang kami
                  </Link>

                  <Link href="/contact" onClick={() => setMenuOpen(false)} className={mobileLink}>
                    Kontak
                  </Link>

                </nav>
              </PopoverContent>

            </Popover>
          </div>

          {/* LOGO */}
          <Link href={logoHref} className="flex items-center">
            <Logo />
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex">
            <NavigationMenu
              viewport
              delayDuration={100}
              skipDelayDuration={300}
            >
              <NavigationMenuList className="gap-1">

                {/* HOME */}
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/" className={navLink}>
                      Home
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                {/* SOLUSI */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger>
                    Solusi
                  </NavigationMenuTrigger>

                  <NavigationMenuContent>
                    <ul className="grid space-x-3 p-2 md:w-170 lg:w-200 grid-cols-[.75fr_1fr_1fr]">
                      <li className="row-span-2">
                        <NavigationMenuLink asChild>
                          <Link
                            href="/"
                            className="from-muted/50 to-muted flex h-full w-full flex-col justify-end rounded-md bg-linear-to-b p-4 no-underline outline-hidden transition-all duration-200 select-none focus:shadow-md md:p-6"
                          >
                            <LogoOnly />
                            <div className="mt-4 text-lg font-semibold">
                              Setaji Sutadho Sejahtera
                            </div>
                            <p className="text-sm text-muted-foreground">
                              Solusi keamanan dan operasional terintegrasi.
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>

                      <li className="col-span-2">
                        <ul className="grid grid-cols-2 gap-2">
                          {FEATURES.map((item) => (
                            <ListItem
                              key={item.href}
                              href={item.href ?? "#"}
                              icon={item.icon}
                              label={item.label}
                            >
                              {item.description}
                            </ListItem>
                          ))}
                        </ul>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* TENTANG */}
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/about" className={navLink}>
                      Tentang kami
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                {/* KONTAK */}
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/contact" className={navLink}>
                      Kontak
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

              </NavigationMenuList>
            </NavigationMenu>
          </div>

        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">
          <Button asChild
            variant="ghost"
            size="sm"
            onClick={onCtaClick}
          >
            <Link href={verificationHref}>
              <ShieldCheck className="h-4 w-4" />
              {ctaText}
            </Link>
          </Button>

          <span className="hidden h-5 w-px bg-border md:block" />
          
          <ThemeToggleButton
            theme={theme === 'dark' ? 'dark' : 'light'}
            onClick={toggleTheme}
            variant="circle-blur"
            start="top-right"
          />
        </div>
      </div>
    </header>
  )
})

Navbar01.displayName = 'Navbar01'


// helper ListItem
const ListItem = React.forwardRef<
  HTMLAnchorElement,
  { href: string; icon: React.ReactNode; label: string; children: React.ReactNode }
>(({ href, icon, label, children }, ref) => (
  <li>
    <NavigationMenuLink asChild>
      <Link
        ref={ref}
        href={href}
        className="block rounded-md p-3 no-underline outline-none hover:bg-accent"
      >
        <div className='text-base font-medium flex items-center gap-2'>
          {icon}
          {label}
        </div>
        <p className="line-clamp-3 text-sm text-muted-foreground">
          {children}
        </p>
      </Link>
    </NavigationMenuLink>
  </li>
))
ListItem.displayName = 'ListItem'
