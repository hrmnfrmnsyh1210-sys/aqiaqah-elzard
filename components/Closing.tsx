import React from "react";

interface ClosingProps {
  childName: string;
  fatherName: string;
  motherName: string;
}

const Closing: React.FC<ClosingProps> = ({ childName, fatherName, motherName }) => {
  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6 text-center text-white overflow-hidden">
      <img
        src="/hero.jpg"
        alt=""
        aria-hidden="true"
        width={720}
        height={1280}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-[#3A5A40]/80"></div>
      <div className="relative z-10 max-w-xl mx-auto">
        <p className="mb-6 text-sm sm:text-base text-stone-100 leading-relaxed">
          Merupakan suatu kehormatan dan kebahagiaan bagi kami sekeluarga,
          apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu
          kepada putra kami.
        </p>
        <p className="mb-8 text-sm sm:text-base text-stone-100 leading-relaxed">
          Atas kehadiran dan doa restunya, kami ucapkan terima kasih.
        </p>
        <h3 className="font-great-vibes text-3xl sm:text-4xl md:text-5xl mb-2 leading-snug">
          Wassalamu'alaikum Wr. Wb.
        </h3>
        <div className="mt-12 sm:mt-16">
          <p className="text-base sm:text-lg text-stone-100">Hormat kami yang berbahagia,</p>
          <h4 className="font-great-vibes text-3xl sm:text-4xl mt-2">
            Keluarga {fatherName} & {motherName}
          </h4>
        </div>
      </div>
    </section>
  );
};

export default Closing;
