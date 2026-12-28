import { staticPageMetadata } from "@/lib/seo";
import StructuredData from "@/components/seo/StructuredData";
import { websiteSchema } from "@/lib/seo";  

export const metadata = staticPageMetadata("/");

import Navbar from "@/components/pages/Navbar"
import Projects from "@/components/pages/Projects"
import Quote from "@/components/pages/Quote";
import Contact from "@/components/pages/Contact"
import Footer from "@/components/pages/Footer"
import Hero from "@/components/pages/Hero"
import About from "@/components/pages/About"
import ParticleExperience from "@/components/hero/particles/ParticleExperience"
import Others from "@/components/pages/Others";
import ExperienceSection from "@/components/pages/Experience";
import TechStack from "@/components/pages/TechStack";
export default function page() {
  return (
    <div className="h-full bg-background">
      <Navbar/>
      <StructuredData />
      <main id="main-content" className="p-4 pt-20 lg:px-90">
         <ParticleExperience>
           <Hero/>
           <About/>
         </ParticleExperience>
         <ExperienceSection/>
         <TechStack/>
         <Projects/>
         <Others/>
         <Contact/>
         <Quote/>
         <Footer/>
      </main>
    </div>
  )
}
