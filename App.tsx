import React, { useState, useRef, useCallback } from "react";
import InvitationCover from "./components/InvitationCover";
import Hero from "./components/Hero";
import InvitationDetails from "./components/InvitationDetails";
import Countdown from "./components/Countdown";
import Gallery from "./components/Gallery";
import Gift from "./components/Gift";
import Wishes from "./components/Wishes";
import MusicPlayer from "./components/MusicPlayer";
import Closing from "./components/Closing";

const App: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const invitationData = {
    childName: "ELZARD SKY ZULFANI",
    fatherName: "Egi",
    motherName: "Velly",
    guestName: "Bapak/Ibu/Saudara/i",
    eventDate: "2026-12-27T08:00:00",
    eventTimes: ["08.00 - 10.00 WIB (Aqiqah)", "13.00 WIB - Selesai"],
    address: "Jl. Purnajaya 1 jalur 2 no.80",
    mapsLink: "https://maps.app.goo.gl/zj9d9V7zZShQD3aE8",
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
              eventDate={invitationData.eventDate}
              eventTimes={invitationData.eventTimes}
            />
            <Countdown targetDate={invitationData.eventDate} />
            <Gallery />
            <Gift />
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
