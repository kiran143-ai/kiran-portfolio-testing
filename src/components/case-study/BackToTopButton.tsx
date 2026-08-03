import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const BackToTopButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className={`fixed bottom-8 right-8 z-40 flex h-14 w-14 items-center justify-center rounded-full
            border border-primary/30 bg-gradient-to-br from-primary/90 to-[hsl(var(--teal-dark))]/90
            shadow-[0_8px_32px_hsl(165_52%_45%/0.45)] backdrop-blur-md
            transition-all duration-300 ease-out
            hover:scale-110 hover:shadow-[0_8px_44px_hsl(165_52%_50%/0.7)]
            active:scale-95
            ${
              visible
                ? "translate-y-0 opacity-100 pointer-events-auto"
                : "translate-y-4 opacity-0 pointer-events-none"
            }`}
        >
          <ArrowUp size={24} strokeWidth={2.5} className="text-primary-foreground" />
        </button>
      </TooltipTrigger>
      <TooltipContent side="left">Back to Top</TooltipContent>
    </Tooltip>
  );
};

export default BackToTopButton;
