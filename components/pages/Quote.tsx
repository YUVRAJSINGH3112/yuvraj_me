"use client";

import {
  Card,
  CardHeader,
  CardDescription,
} from "@/components/ui/card";

import { useEffect, useState } from "react";
import { FaQuoteLeft } from "react-icons/fa";

type QuoteType = {
  quote: string;
  author: string;
};

const fallBackQuote: QuoteType = {
  quote: "The best way to predict the future is to create it.",
  author: "Peter Drucker",
};

export default function Quote() {
  const [quote, setQuote] = useState<QuoteType>(fallBackQuote);

  useEffect(() => {
    const fetchQuote = async () => {
      try {
        const response = await fetch(
          "https://motivational-spark-api.vercel.app/api/quotes/random"
        );

        if (!response.ok) throw new Error("Failed to fetch quote");

        const data = await response.json();
        setQuote(data);
      } catch {
        setQuote(fallBackQuote);
      }
    };

    fetchQuote();
  }, []);

  return (
    <Card
      className="
        group relative isolate w-full rounded-sm
        overflow-hidden my-20
        border-chart-2/20
        transition-all duration-300
        hover:border-chart-2/50
        hover:shadow-lg hover:shadow-chart-3/5
      "
    >
      {/* Subtle background gradient */}
      <div
        className="
          pointer-events-none absolute inset-0 -z-10
          bg-linear-to-r
          from-chart-1/10 via-transparent to-transparent
          dark:from-chart-5/15
          opacity-60 group-hover:opacity-100
          transition-opacity duration-300
        "
      />

      {/* Left accent line */}
      <div
        className="
          absolute left-0 top-0 bottom-0 w-0.5
          bg-linear-to-b
          from-chart-4 via-chart-2 to-chart-1
        "
      />

      {/* Background quote icon */}
      <FaQuoteLeft
        className="
          pointer-events-none absolute left-3 top-3
          text-6xl text-chart-3 dark:text-chart-1
          opacity-10
          transition-all duration-500
          group-hover:opacity-20
          group-hover:scale-110
          motion-reduce:transform-none
        "
      />

      <CardHeader className="relative z-10">
        <CardDescription className="italic">
          {quote.quote}
        </CardDescription>

        <p className="text-[16px] mt-2 text-foreground text-right">
          <span className="text-chart-3 dark:text-chart-1">
            —
          </span>{" "}
          {quote.author}
        </p>
      </CardHeader>
    </Card>
  );
}