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
    mapsLink: "https://www.google.com/maps?q=0.01132885180413723,109.32585144042969&z=17&hl=id",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=0.01132885180413723,109.32585144042969&z=17&hl=id&output=embed",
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
