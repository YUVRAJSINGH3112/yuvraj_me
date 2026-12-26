import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import {
  Mail,
  MapPin,
  Send,
  Phone,
  Handshake,
  CheckCircle2,
  Clock,
} from "lucide-react";

import Link from "next/link";

export default function Contact() {
  return (
    <section className="my-10">
      {/* Section heading */}
      <div className="mt-10 mb-6">
        <p className="leading-none text-muted-foreground">
          Get in
        </p>

        <h2 className="flex items-center gap-2 text-3xl font-extrabold leading-tight">
          <Mail className="size-6 text-chart-3 dark:text-chart-1" />
          CONTACT
        </h2>

        <div className="mt-2 h-0.5 w-16 rounded-full bg-linear-to-r from-chart-4 via-chart-2 to-chart-1" />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-stretch">
        {/* Contact card */}
        <Card
          className="
            group relative isolate overflow-hidden
            mx-auto flex w-full max-w-sm flex-1 flex-col
            border-chart-2/20
            transition-all duration-300
            hover:border-chart-2/50
            hover:shadow-lg hover:shadow-chart-3/5
          "
        >
          {/* Subtle blue gradient */}
          <div
            className="
              pointer-events-none absolute inset-0 -z-10
              bg-linear-to-br
              from-chart-1/10 via-transparent to-transparent
              dark:from-chart-5/15
              transition-opacity duration-300
              group-hover:opacity-100
              opacity-70
            "
          />

          <CardHeader>
            <CardTitle role="heading" aria-level={3} className="text-xl font-extrabold">
              CONTACT ME
            </CardTitle>

            <CardDescription>
              Feel free to reach out for collaborations,
              hackathons, or just to connect! I&apos;m always
              excited to work on innovative projects.
            </CardDescription>
          </CardHeader>

          <CardContent className="flex-1">
            <div className="flex flex-col gap-2">
              <div className="group/item flex items-center gap-2">
                <Mail
                  size={15}
                  className="
                    shrink-0 text-chart-3 dark:text-chart-1
                    transition-transform duration-300
                    group-hover/item:scale-110
                  "
                />
                <p className="break-all">
                  yuvrajsingh3112s@gmail.com
                </p>
              </div>

              <div className="group/item flex items-center gap-2">
                <Phone
                  size={15}
                  className="
                    shrink-0 text-chart-3 dark:text-chart-1
                    transition-transform duration-300
                    group-hover/item:scale-110
                  "
                />
                +91 9555103969
              </div>

              <div className="group/item flex items-center gap-2">
                <MapPin
                  size={15}
                  className="
                    shrink-0 text-chart-3 dark:text-chart-1
                    transition-transform duration-300
                    group-hover/item:scale-110
                  "
                />
                Lucknow, Uttar Pradesh
              </div>
            </div>
          </CardContent>

          {/* Original button — unchanged */}
          <CardFooter className="mt-auto">
            <Button asChild className="w-full">
              <Link href="/contact">
                <Send size={15} /> Send Message
              </Link>
            </Button>
          </CardFooter>
        </Card>

        {/* Collaboration card */}
        <Card
          className="
            group relative isolate overflow-hidden
            mx-auto flex w-full max-w-sm flex-1 flex-col
            transition-all duration-300
            hover:border-chart-2/50
            hover:shadow-lg hover:shadow-chart-3/5
          "
        >
          {/* Hover gradient */}
          <div
            className="
              pointer-events-none absolute inset-0 -z-10
              bg-linear-to-br
              from-chart-1/10 via-transparent to-transparent
              dark:from-chart-5/15
              opacity-0 transition-opacity duration-300
              group-hover:opacity-100
            "
          />

          <CardHeader>
            <CardTitle role="heading" aria-level={3} className="flex items-center gap-2 text-xl font-extrabold">
              <Handshake
                size={20}
                className="shrink-0 text-chart-3 dark:text-chart-1"
              />
              LET&apos;S CONNECT
            </CardTitle>

            <CardDescription>
              Open to collaborations, exciting opportunities
              and meaningful conversations.
            </CardDescription>
          </CardHeader>

          <CardContent className="flex-1">
            <div className="flex flex-col gap-2">
              {[
                "Freelance projects",
                "Full-time opportunities",
                "Technical collaborations",
                "Hackathon partnerships",
              ].map((item) => (
                <div
                  key={item}
                  className="group/item flex items-center gap-2"
                >
                  <CheckCircle2
                    size={15}
                    className="
                      shrink-0 text-chart-3 dark:text-chart-1
                      transition-transform duration-300
                      group-hover/item:scale-110
                    "
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="my-4 h-px bg-linear-to-r from-chart-2/30 via-border to-transparent" />

            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock
                  size={15}
                  className="shrink-0 text-chart-3 dark:text-chart-1"
                />
                Usually responds within 24 hours
              </div>

              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail
                  size={15}
                  className="shrink-0 text-chart-3 dark:text-chart-1"
                />
                Email or LinkedIn preferred
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}