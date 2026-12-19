import React, { useEffect, useRef, useState } from "react";
import { Floral } from "./Icons";

interface HeroProps {
  childName: string;
  fatherName: string;
  motherName: string;
}

interface AnimatedTextProps {
  text: string;
  startDelayMs?: number;
  stepMs?: number;
  className?: string;
  isVisible: boolean;
}

const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  startDelayMs = 0,
  stepMs = 40,
  className = "",
  isVisible,
}) => {
  if (!isVisible) {
    return <span className={`${className} opacity-0`}>{text}</span>;
  }

  let charIndex = 0;
  const words = text.split(" ");

  return (
    <span className={className} aria-label={text}>
      {words.map((word, wordIdx) => (
        <span key={wordIdx} className="inline-block whitespace-nowrap">
          {word.split("").map((char, idx) => {
            const delay = startDelayMs + charIndex * stepMs;
            charIndex += 1;
            return (
              <span
                key={idx}
                className="animate-letter"
                style={{ animationDelay: `${delay}ms` }}
                aria-hidden="true"
              >
                {char}
              </span>
            );
          })}
          {wordIdx < words.length - 1 && (
            <span className="inline-block">&nbsp;</span>
          )}
        </span>
      ))}
    </span>
  );
};

const Hero: React.FC<HeroProps> = ({ childName, fatherName, motherName }) => {
  const [isRevealed, setIsRevealed] = useState(false);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 25) {
        setIsRevealed(true);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    const target = triggerRef.current;
    let observer: IntersectionObserver | undefined;
    if (target) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            setIsRevealed(true);
            observer?.disconnect();
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(target);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer?.disconnect();
    };
  }, []);

  const titleText = "Tasyakuran Aqiqah & Gunting Rambut";
  const parentsLabel = "Putra dari:";
  const parentsName = `${fatherName} & ${motherName}`;

  const titleDuration = titleText.replace(/\s/g, "").length * 22;
  const childStart = titleDuration + 80;
  const childDuration = childName.replace(/\s/g, "").length * 38;
  const labelStart = childStart + childDuration + 80;
  const labelDuration = parentsLabel.replace(/\s/g, "").length * 25;
  const parentsStart = labelStart + labelDuration + 60;

  return (
    <section className="relative min-h-[165dvh] text-center text-white">
      {/* Sticky full-screen photo */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col items-center justify-end">
        <img
          src="/hero.jpg"
          alt={childName}
          width={720}
          height={1280}
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center will-change-transform"
        />
        {/* Subtle dark overlay that deepens smoothly once scrolled */}
        <div
          className={`absolute inset-0 transition-all duration-700 ${
            isRevealed
              ? "bg-gradient-to-b from-[#3A5A40]/55 via-[#3A5A40]/35 to-[#3A5A40]/90"
              : "bg-gradient-to-t from-black/35 via-transparent to-transparent"
          }`}
        ></div>

        {/* Scroll down hint while photo is full and untouched */}
        <div
          className={`relative z-10 mb-10 flex flex-col items-center gap-1.5 transition-opacity duration-500 ${
            isRevealed ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <span className="text-xs uppercase tracking-[0.2em] text-white/90 bg-black/25 backdrop-blur-sm px-4 py-1.5 rounded-full">
            Scroll ke bawah
          </span>
          <span className="text-lg animate-bounce text-white/90" aria-hidden="true">
            ↓
          </span>
        </div>

        {/* Revealed text overlay on the sticky photo when scrolled */}
        <div
          className={`absolute inset-0 z-10 flex flex-col items-center justify-between px-5 py-14 transition-opacity duration-500 ${
            isRevealed ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          {/* Cute twinkling stars */}
          <span
            className="absolute top-12 left-6 text-yellow-200/80 text-lg animate-twinkle pointer-events-none"
            style={{ animationDelay: "0s" }}
            aria-hidden="true"
          >
            ✦
          </span>
          <span
            className="absolute top-24 right-7 text-yellow-200/70 text-sm animate-twinkle pointer-events-none"
            style={{ animationDelay: "0.9s" }}
            aria-hidden="true"
          >
            ✦
          </span>
          <span
            className="absolute bottom-36 left-8 text-yellow-200/75 text-base animate-twinkle pointer-events-none"
            style={{ animationDelay: "1.6s" }}
            aria-hidden="true"
          >
            ✦
          </span>

          {/* Top badge & floating icon */}
          <div className="flex flex-col items-center mt-2">
            <p className="text-xs sm:text-sm uppercase tracking-[0.18em] bg-white/15 backdrop-blur-sm px-4 py-1.5 rounded-full border border-white/25 text-stone-100">
              <AnimatedText
                text={titleText}
                startDelayMs={50}
                stepMs={22}
                isVisible={isRevealed}
              />
            </p>
            <div className="mt-4 animate-float">
              <Floral className="w-12 h-12 text-white/85 drop-shadow" />
            </div>
          </div>

          {/* Bottom baby name & parents */}
          <div className="flex flex-col items-center mb-2">
            <h1 className="font-great-vibes text-3xl sm:text-5xl md:text-6xl my-3 drop-shadow-lg leading-snug tracking-wide">
              <AnimatedText
                text={childName}
                startDelayMs={childStart}
                stepMs={38}
                isVisible={isRevealed}
              />
            </h1>
            <div
              className={`w-16 h-0.5 bg-white/50 rounded-full my-2 transition-all duration-700 ${
                isRevealed ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
              }`}
            ></div>
            <p className="text-sm sm:text-base mt-1 text-stone-200">
              <AnimatedText
                text={parentsLabel}
                startDelayMs={labelStart}
                stepMs={25}
                isVisible={isRevealed}
              />
            </p>
            <h2 className="text-xl sm:text-2xl font-semibold mt-1 tracking-wide">
              <AnimatedText
                text={parentsName}
                startDelayMs={parentsStart}
                stepMs={38}
                isVisible={isRevealed}
              />
            </h2>
          </div>
        </div>
      </div>

      {/* Scroll trigger area below the initial 100dvh fold */}
      <div ref={triggerRef} className="h-[65dvh] w-full pointer-events-none" />
    </section>
  );
};

export default Hero;
