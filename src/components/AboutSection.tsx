import React from "react";

const AVATAR = "soli-headshot.png";

export default function AboutSection() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-5">
      <img
        src={AVATAR}
        alt="Soli Bailey"
        className="h-42 w-42 sm:h-32 sm:w-32 rounded-full object-cover ring-1 ring-black/5"
      />

      <div className="flex-1">
        <h2 className="text-lg sm:text-xl font-semibold text-neutral-900">
          About Soli
        </h2>

        <p className="mt-1 text-[13.5px] sm:text-sm leading-relaxed text-neutral-700">
          Soli Bailey hails from the hippie–friendly, laid-back town of Byron Bay. Soli won the ASP Australasia Pro Junior Series back in 2014 and has quietly gone about climbing the world surfing ranks up into the WSL world tour . Having surfed since the age of two, he realized pretty quickly he had little dreams for anything else, but to surf. So far, he has managed to live his dream, traveling the world establishing an impressive competitive career. From qualification to winning the prestige pipe masters and culminating with the opportunity to wear the Aboriginal flag on his jersey as a proud Indigenous Australian.
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-[11px] font-medium text-blue-600">
            Professional Surfer
          </span>
          <span className="rounded-full bg-green-50 px-3 py-1 text-[11px] font-medium text-green-600">
            Content Creator
          </span>
          <span className="rounded-full bg-purple-50 px-3 py-1 text-[11px] font-medium text-purple-600">
            Global Influencer
          </span>
        </div>
      </div>
    </div>
  );
}
