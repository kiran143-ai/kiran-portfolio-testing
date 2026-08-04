import { useEffect, useRef, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  type CarouselApi,
} from "@/components/ui/carousel";

interface PartnerModuleSlide {
  title: string;
  description: string;
  image: string;
}

const PartnerModuleCarousel = ({ slides }: { slides: PartnerModuleSlide[] }) => {
  const [api, setApi] = useState<CarouselApi>();
  const paused = useRef(false);

  useEffect(() => {
    if (!api) return;
    const id = setInterval(() => {
      if (paused.current) return;
      if (api.canScrollNext()) {
        api.scrollNext();
      } else {
        api.scrollTo(0);
      }
    }, 3000);
    return () => clearInterval(id);
  }, [api]);

  return (
    <div onMouseEnter={() => (paused.current = true)} onMouseLeave={() => (paused.current = false)}>
      <Carousel setApi={setApi} opts={{ align: "start", loop: false }} className="relative">
        <CarouselContent className="-ml-6">
          {slides.map((slide) => (
            <CarouselItem key={slide.title} className="basis-[85%] pl-6 sm:basis-[60%] lg:basis-[38%]">
              <div className="overflow-hidden rounded-xl border border-border bg-card shadow-lg transition-transform duration-300 ease-out hover:scale-[1.02] hover:shadow-[var(--shadow-glow)]">
                <img
                  src={slide.image}
                  alt={`KidActs Partner Module - ${slide.title}`}
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
              <div className="mt-4">
                <h4 className="font-semibold text-foreground mb-1">{slide.title}</h4>
                <p className="text-sm text-muted-foreground">{slide.description}</p>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-2 h-10 w-10 border-primary/30 bg-background/80 backdrop-blur-md disabled:opacity-0 lg:left-4" />
        <CarouselNext className="right-2 h-10 w-10 border-primary/30 bg-background/80 backdrop-blur-md disabled:opacity-0 lg:right-4" />
      </Carousel>
    </div>
  );
};

export default PartnerModuleCarousel;
