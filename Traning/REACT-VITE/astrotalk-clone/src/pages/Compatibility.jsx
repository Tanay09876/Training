import React from "react";
import ZodiacCard from "../components/ZodiacCard";

// Placeholder images (Replace with actual assets or URLs)
const zodiacData = [
  { sign: "Aries", date: "Mar 21 - Apr 19", image: "/images/aries.png" },
  { sign: "Taurus", date: "Apr 20 - May 20", image: "/images/taurus.png" },
  { sign: "Gemini", date: "May 21 - Jun 21", image: "/images/gemini.png" },
  { sign: "Cancer", date: "Jun 22 - Jul 22", image: "/images/cancer.png" },
  { sign: "Leo", date: "Jul 23 - Aug 22", image: "/images/leo.png" },
  { sign: "Virgo", date: "Aug 23 - Sep 22", image: "/images/virgo.png" },
];

const Compatibility = () => {
  return (
    <div className="px-4 py-10 max-w-5xl mx-auto text-gray-700">
      <h1 className="text-3xl font-bold text-center">Compatibility</h1>
      <p className="text-center text-lg font-medium mt-2">Check your love compatibility</p>
      <div className="border-t-2 border-gray-300 w-20 mx-auto my-4"></div>

      <div className="text-sm space-y-4 text-center max-w-3xl mx-auto">
        <p>
          You don’t always get along like a blaze on flames with people, but when you’re with that "special person," you feel happy and in control...
        </p>
        <p>
          Do you believe your heart might have jumped a beat if you had met that particular someone? If so, find out...
        </p>
        <p>
          Zodiac sign compatibility reveals more than just compatibility in romantic relationships...
        </p>
        <p>
          Love compatibility can also forecast how your relationship will develop in the future...
        </p>
      </div>

      <h2 className="text-2xl font-bold text-center mt-10">Choose Your Sign</h2>

      <div className="mt-6 flex flex-wrap justify-center gap-6">
        {zodiacData.map((zodiac, index) => (
          <ZodiacCard key={index} {...zodiac} />
        ))}
      </div>
    </div>
  );
};

export default Compatibility;
