"use client"
import Link from "next/link"
import { useState } from "react"
import { ThemeToggleButton } from "@/components/ui/ThemeToggleButton"
import { Menu, X, Home, BriefcaseBusiness, Contact2, Code } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Image from "next/image";

export default function Navbar() {

  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="
  fixed top-0 left-0 right-0
  z-50
  backdrop-blur-xl
">

  <div className="
    flex justify-between items-center
    lg:px-90
    p-3
  ">
    
<Link
  href="/"
  aria-label="Go to homepage"
  className="
    group relative grid size-10 shrink-0
    place-items-center rounded-lg
    transition-all duration-300
    hover:bg-chart-2/5
    active:scale-95
  "
>
  <Image
    src="/images/ys-logo.svg"
    alt="Yuvraj Singh Logo"
    width={40}
    height={40}
    priority
    className="
      object-contain
      transition-transform duration-300
      group-hover:scale-110
    "
  />
</Link>

      <div className="flex items-center gap-3">

        <ThemeToggleButton className="h-10 w-10 p-2" />

        <div
          className="h-10 w-10 flex items-center justify-center 
          bg-secondary border border-white/10 rounded-lg 
          cursor-pointer hover:bg-white/15 transition-all active:scale-95"
        >

          <DropdownMenu modal={false} open={isOpen} onOpenChange={setIsOpen}>

            <DropdownMenuTrigger asChild>

              <button className="p-2">

                <AnimatePresence mode="wait">

                  {isOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0, scale: 0.8 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: 90, opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.25 }}
                    >
                      <X size={22} className="text-primary" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0, scale: 0.8 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: -90, opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.25 }}
                    >
                      <Menu size={22} className="text-primary" />
                    </motion.div>
                  )}

                </AnimatePresence>

              </button>

            </DropdownMenuTrigger>


            <DropdownMenuContent className="w-40 " align="end">

              <DropdownMenuGroup>

                <DropdownMenuItem>
                  <Link href="/" className="flex items-center gap-2">
                    <Home className="h-8 w-8" />
                    Home
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                  <Link href="/projects" className="flex items-center gap-2">
                    <BriefcaseBusiness className="h-8 w-8" />
                    Projects
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/coding-stats" className="flex items-center gap-2">
                    <Code className="h-8 w-8" />
                    Coding Stats
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuGroup>

              <DropdownMenuItem>
                <Link href="/contact" className="flex items-center gap-2">
                  <Contact2 className="h-8 w-8" />
                  Contact
                </Link>
              </DropdownMenuItem>

            </DropdownMenuContent>

          </DropdownMenu>

        </div>

      </div>
    
  </div>

</nav>
  )
}
