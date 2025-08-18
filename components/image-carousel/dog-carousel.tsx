"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";

export function DogCarousel({ images }: { images: string[] }) {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <Carousel className="group relative">
        <CarouselContent>
          {images.map((image) => (
            <CarouselItem key={image}>
              <div className="relative aspect-video rounded-xl overflow-hidden">
                <Image
                  src={image}
                  alt={image}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Custom Navigation Arrows */}
        <CarouselPrevious className="left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <CarouselNext className="right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Indicators */}
        {/* <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {images.map((_, index) => (
            <Button
              key={index}
              variant="ghost"
              size="icon"
              className="h-2 w-2 p-0 rounded-full hover:bg-white/50"
              onClick={() => api?.scrollTo(index)}
            >
              <span
                className={`block h-2 w-2 rounded-full transition-all ${
                  api?.selectedScrollSnap() === index
                    ? "bg-white w-4"
                    : "bg-white/50"
                }`}
              />
            </Button>
          ))}
        </div> */}
      </Carousel>
    </div>
  );
}
