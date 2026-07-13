import { useEffect, useRef } from "react";
import heroImage from "@/assets/designer-hero.png";
import heroVideo from "@/assets/Hero.mp4";
import LightRays from "@/effects/LightRays";


const title = "Product Design Leader";

// Pause on the last frame (icons) before replaying, instead of an instant loop.
const REPLAY_GAP_MS = 6500;

const HeroSection = () => {
  const imageRef = useRef(null);
  const mobileVideoRef = useRef(null);

  useEffect(() => {
    const image = imageRef.current;
    if (!image) return;

    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      image.style.transform = `translate(${x}px, ${y}px) scale(1.02)`;
    };

    const reset = () => {
      image.style.transform = "translate(0,0) scale(1)";
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", reset);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", reset);
    };
  }, []);

  useEffect(() => {
    const videos = [imageRef.current, mobileVideoRef.current].filter(Boolean);
    if (videos.length === 0) return;

    const timeouts = [];
    const handleEnded = (e) => {
      const video = e.target;
      timeouts.push(
        setTimeout(() => {
          video.currentTime = 0;
          video.play();
        }, REPLAY_GAP_MS)
      );
    };

    videos.forEach((video) => video.addEventListener("ended", handleEnded));
    return () => {
      videos.forEach((video) => video.removeEventListener("ended", handleEnded));
      timeouts.forEach(clearTimeout);
    };
  }, []);

 return (
  <section className="relative py-12 md:py-20 overflow-hidden min-h-[600px]">

    {/* LIGHT RAYS BACKGROUND */}
    <div className="absolute inset-0 z-0 pointer-events-none">
      <LightRays
        raysOrigin="top-center"
        raysColor="#ffffff"
        raysSpeed={1}
        lightSpread={0.5}
        rayLength={3}
        followMouse={true}
        mouseInfluence={0.1}
        noiseAmount={0}
        distortion={0}
        pulsating={false}
        fadeDistance={1}
        saturation={1}
        className="custom-rays"
      />
    </div>

    {/* RIGHT HERO VIDEO (full-bleed, desktop) — blends into the dark background, no card/box */}
    <div
      className="hidden lg:block absolute inset-y-0 right-0 z-[1] w-[55%] pointer-events-none"
      style={{
        maskImage: "linear-gradient(to left, black 65%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to left, black 65%, transparent 100%)",
      }}
    >
      <video
        ref={imageRef}
        src={heroVideo}
        autoPlay
        muted
        playsInline
        className="w-full h-full object-cover"
      />
    </div>

    {/* HERO CONTENT */}
    <div className="relative z-10 container mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-12 items-center">

        {/* LEFT */}
        <div>
          <h1 className="font-display text-5xl md:text-6xl lg:text-6xl font-bold mb-4 flex flex-wrap">
            {title.split("").map((char, i) => (
              <span
                key={i}
                className="hero-letter"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </h1>

          {/* 
<p className="text-primary text-lg md:text-xl mb-6">
  15+ Years Experience – Crafting Smarter Experiences with AI Driven Design. Scalable Systems & Dev-Ready UI.
</p> 
*/}

<p className="text-primary text-lg md:text-ml mb-6">
   UX Strategy | Design Systems | AI-Enabled Workflows |  Dev-Ready UI
</p>

<p className="text-muted-foreground leading-relaxed max-w-3xl">
  I lead product design initiatives that balance user experience, business goals, and technical feasibility. 
  My work focuses on building accessible, reusable UI systems that scale across products.
  <br /><br />
  With practical front-end fluency in HTML, CSS, Tailwind, JavaScript, and React, I collaborate deeply with
  engineering teams to translate design systems into reliable, production-ready components.
  <br /><br />
  <span className="text-foreground font-medium">
    I strategically integrate AI into my workflow to accelerate research, exploration, and iteration while ensuring product thinking and user value remain human-led.
  </span>
</p>
        </div>

        {/* RIGHT IMAGE (original — commented out, kept for easy revert)
        <div className="flex justify-center lg:justify-end">
          <div className="relative">
            <img
              ref={imageRef}
              src={heroImage}
              alt="Product Designer"
              className="w-80 md:w-96 lg:w-[32rem] xl:w-[36rem] rounded-2xl object-cover"
            />
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-transparent rounded-2xl -z-10 blur-xl" />
          </div>
        </div>
        */}

        {/* RIGHT VIDEO (mobile/tablet fallback — desktop uses the full-bleed video above) */}
        <div className="flex justify-center lg:hidden order-first">
          <video
            ref={mobileVideoRef}
            src={heroVideo}
            autoPlay
            muted
            playsInline
            className="w-64 sm:w-80 md:w-96 max-w-full object-cover"
            style={{
              maskImage: "radial-gradient(ellipse at center, black 30%, transparent 85%)",
              WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 85%)",
            }}
          />
        </div>

      </div>
    </div>

  </section>
);


};

export default HeroSection;
