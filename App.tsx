import React, { useState, useRef, useCallback, useMemo } from "react";
import InvitationCover from "./components/InvitationCover";
import Hero from "./components/Hero";
import InvitationDetails from "./components/InvitationDetails";
import Countdown from "./components/Countdown";
import Gallery from "./components/Gallery";
import Wishes from "./components/Wishes";
import MusicPlayer from "./components/MusicPlayer";
import Closing from "./components/Closing";

const App: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const guestName = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    const queryName = params.get("to") || params.get("nama");
    const pathSegment = window.location.pathname
      .replace(/^\/+|\/+$/g, "")
      .split("/")[0];
    const hashName = window.location.hash.replace(/^#\/?/, "");

    const rawName =
      queryName ||
      (pathSegment && pathSegment !== "index.html" ? pathSegment : "") ||
      hashName;

    if (!rawName) return "Bapak/Ibu/Saudara/i";

    try {
      const formatted = decodeURIComponent(rawName)
        .replace(/[-_+]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      return formatted || "Bapak/Ibu/Saudara/i";
    } catch {
      return rawName.trim() || "Bapak/Ibu/Saudara/i";
    }
  }, []);

  const invitationData = {
    childName: "ELZARD SKY ZULFANI",
    fatherName: "Egi",
    motherName: "Velly",
    guestName,
    eventDate: "2026-12-27T08:00:00",
    eventTimes: ["08.00 - 10.00 WIB (Aqiqah)", "13.00 WIB - Selesai"],
    address: "Jl. Purnajaya 1 jalur 2 no.80",
    mapsLink: "https://www.google.com/maps/dir/?api=1&destination=0.011328899988562766,109.32327647496419",
    mapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3989.8182423505586!2d109.32327647496419!3d0.011328899988562766!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMMKwMDAnNDAuOCJOIDEwOcKwMTknMzMuMSJF!5e0!3m2!1sid!2sid!4v1798090586761!5m2!1sid!2sid",
  };

  const handleOpenInvitation = useCallback(() => {
    setIsOpen(true);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch((error) => {
            console.error("Audio playback failed:", error);
            setIsPlaying(false);
          });
      }
    }
  }, []);

  const togglePlay = useCallback(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch((error) => console.error("Audio playback failed:", error));
      }
    }
  }, [isPlaying]);

  return (
    <>
      <audio ref={audioRef} src="/musik.mp3" loop preload="auto" />
      {!isOpen ? (
        <InvitationCover
          guestName={invitationData.guestName}
          onOpen={handleOpenInvitation}
          childName={invitationData.childName}
        />
      ) : (
        <div className="bg-[#FBF9F7] text-[#36454F] antialiased overflow-x-clip font-normal">
          <main className="max-w-xl mx-auto bg-white shadow-sm">
            <Hero
              childName={invitationData.childName}
              fatherName={invitationData.fatherName}
              motherName={invitationData.motherName}
            />
            <InvitationDetails
              address={invitationData.address}
              mapsLink={invitationData.mapsLink}
              mapsEmbedUrl={invitationData.mapsEmbedUrl}
              eventDate={invitationData.eventDate}
              eventTimes={invitationData.eventTimes}
            />
            <Countdown targetDate={invitationData.eventDate} />
            <Gallery />
            <Wishes />
            <Closing
              childName={invitationData.childName}
              fatherName={invitationData.fatherName}
              motherName={invitationData.motherName}
            />
          </main>
          <MusicPlayer isPlaying={isPlaying} onTogglePlay={togglePlay} />
        </div>
      )}
    </>
  );
};

export default App;
