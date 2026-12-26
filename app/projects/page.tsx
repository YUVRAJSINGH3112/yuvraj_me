import { staticPageMetadata } from "@/lib/seo";
import ProjectVisual from "@/components/pages/ProjectVisual";

export const metadata = staticPageMetadata("/projects");


import Navbar from "@/components/pages/Navbar"
import ProjectTab from "@/components/pages/ProjectTab"
import ProjectTechnologies from "@/components/pages/ProjectTechnologies"
import { projectList } from "@/data/projects"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {ArrowRight} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function () {
  return (
    <div className="h-full lg:px-90">
      <Navbar />
      <main id="main-content" className="px-4 mt-6 pt-18">
        <p className="text-muted-foreground font-bold leading-none">Featured</p>
        <h1 className="text-3xl font-extrabold leading-tight">AI &amp; SOFTWARE PROJECTS</h1>
        <ProjectTab />
        <div className=" my-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {
            projectList.map((project, idx) => {
              return (
                <Card className="mx-auto w-full max-w-sm pt-0 mt-4 flex flex-col h-full" key={idx}>
                
                              <div className="relative aspect-video">
                                {project.image ? <Image
                                  src={project.image}
                                  alt={project.imageAlt ?? ""}
                                  fill
                                  sizes="(min-width: 1544px) 384px, (min-width: 1024px) calc(50vw - 24.25rem), (min-width: 824px) 384px, (min-width: 768px) calc(50vw - 1.75rem), (min-width: 416px) 384px, calc(100vw - 2rem)"
                                  className="object-cover
                                  hover:scale-[1.05]
                                  transition-all duration-500 "
                                /> : <div className="absolute inset-0 grid place-items-center p-4"><ProjectVisual slug={project.slug} title={project.title} /></div>}
                
                              </div>
                
                              <CardHeader>
                                <CardAction>
                                  <Badge variant="secondary" className='bg-blue-400 border border-neutral-400'>{project.type}</Badge>
                                </CardAction>
                
                                <CardTitle as="h2" className="text-xl font-extrabold">
                                  {project.title}
                                </CardTitle>
                
                                <CardDescription className="">
                                  {project.description}
                                </CardDescription>
                              </CardHeader>

                              <ProjectTechnologies slug={project.slug} />
                
                              <CardFooter className="mt-auto">
                                <Button asChild className="w-full text-md py-4">
                                  <Link href={`/projects/${project.slug}`} aria-label={`View details about ${project.title}`}> View Details<ArrowRight /></Link>
                                </Button>
                              </CardFooter>
                
                            </Card>
              )
            })
          }
        </div>
      </main>
    </div>
  )
}
