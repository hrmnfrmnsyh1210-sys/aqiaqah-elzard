import React from "react";
import { MailOpen } from "./Icons";

interface InvitationCoverProps {
  guestName: string;
  childName: string;
  onOpen: () => void;
}

const InvitationCover: React.FC<InvitationCoverProps> = ({
  guestName,
  childName,
  onOpen,
}) => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center p-6 text-center text-white overflow-hidden">
      <img
        src="/hero.jpg"
        alt=""
        aria-hidden="true"
        width={720}
        height={1280}
        decoding="async"
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-[#3A5A40]/75 backdrop-blur-sm"></div>

      {/* Cute twinkling stars on cover */}
      <span
        className="absolute top-14 left-8 text-yellow-200/80 text-xl animate-twinkle pointer-events-none"
        style={{ animationDelay: "0.2s" }}
        aria-hidden="true"
      >
        ✦
      </span>
      <span
        className="absolute top-28 right-10 text-yellow-200/75 text-sm animate-twinkle pointer-events-none"
        style={{ animationDelay: "1.1s" }}
        aria-hidden="true"
      >
        ✦
      </span>
      <span
        className="absolute bottom-32 left-10 text-yellow-200/70 text-base animate-twinkle pointer-events-none"
        style={{ animationDelay: "1.8s" }}
        aria-hidden="true"
      >
        ✦
      </span>

      <div className="relative z-10 flex flex-col items-center justify-between h-full w-full max-w-md mx-auto">
        <div className="mt-14 sm:mt-20 text-center">
          <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-stone-200 fade-in">
            The Aqiqah & Naming Ceremony of
          </p>
          <h1 className="font-great-vibes text-3xl sm:text-5xl my-5 text-white drop-shadow-lg leading-snug tracking-wide px-2 animate-pop-in">
            {childName}
          </h1>
        </div>

        <div className="mb-14 sm:mb-20 text-center flex flex-col items-center">
          <p className="text-sm sm:text-base text-stone-200">Kepada Yth.</p>
          <p className="text-lg sm:text-xl font-semibold tracking-wider my-2 text-white">
            {guestName}
          </p>
          <button
            onClick={onOpen}
            className="bg-[#DAD7CD]/95 hover:bg-[#DAD7CD] text-[#3A5A40] font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300 flex items-center gap-3 mt-6 animate-pulse-slow active:scale-95"
          >
            <MailOpen className="w-5 h-5 animate-float" />
            Buka Undangan
          </button>
        </div>
      </div>
    </div>
  );
};

export default InvitationCover;
