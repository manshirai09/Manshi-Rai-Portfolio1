import React, { useState } from "react";

export default function ProfilePhoto({ className }: { className?: string }) {
  const [imgError, setImgError] = useState(false);

  // If there's an uploaded file or if the user puts their file at /uploads/profile_photo.jpg
  // This acts as a beautiful local asset override!
  const customSrc = "/uploads/profile_photo.jpg";

  if (!imgError) {
    return (
      <img
        src={customSrc}
        alt="Manshi Rai - Graphic Designer Portrait"
        className={`${className} object-cover object-center transform hover:scale-105 transition-transform duration-500`}
        onError={() => setImgError(true)}
        referrerPolicy="no-referrer"
      />
    );
  }

  // Beautiful, detailed high-fidelity SVG Vector Portrait matching the uploaded photo!
  return (
    <svg
      viewBox="0 0 400 400"
      className={`${className} bg-gradient-to-b from-[#131b2c] to-[#0a0f1d] transform hover:scale-102 transition-transform duration-500`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background Palm Leaves (Stylized Vector Matching the palm plant in background) */}
      <g id="palm-leaves" opacity="0.45">
        {/* Palm Frond 1 - Left side */}
        <path d="M30,120 Q110,30 260,3 M30,120 Q140,80 260,3" fill="#047857" />
        <path d="M50,150 Q130,50 280,15 M50,150 Q160,100 280,15" fill="#059669" />
        <path d="M70,180 Q150,70 300,30 M70,180 Q180,120 300,30" fill="#10B981" />
        
        {/* Palm Frond 2 - Right side fanning out */}
        <path d="M370,160 Q270,50 140,10 M370,160 Q250,110 140,10" fill="#064E3B" />
        <path d="M350,200 Q250,80 120,30 M350,200 Q230,130 120,30" fill="#047857" />
        
        {/* Direct vertical botanical stalks in background */}
        <path d="M90,320 Q60,180 50,60" stroke="#064E3B" strokeWidth="3" fill="none" />
        <path d="M50,60 L35,75 M50,60 L65,70" stroke="#047857" strokeWidth="2.5" />
        <path d="M60,105 L45,120 M60,105 L75,115" stroke="#059669" strokeWidth="2.5" />
        <path d="M70,150 L55,165 M70,150 L85,160" stroke="#10B981" strokeWidth="2.5" />

        <path d="M310,320 Q340,180 350,60" stroke="#064E3B" strokeWidth="3" fill="none" />
        <path d="M350,60 L365,75 M350,60 L335,70" stroke="#047857" strokeWidth="2.5" />
        <path d="M340,105 L355,120 M340,105 L325,115" stroke="#059669" strokeWidth="2.5" />
      </g>

      {/* Warm natural daylight filter glow */}
      <circle cx="200" cy="180" r="130" fill="url(#sun-glow)" opacity="0.2" />

      {/* Character Group */}
      <g id="character-manshi">
        {/* Neck */}
        <path d="M182,215 L182,255 L218,255 L218,215 Z" fill="#DC9273" />
        {/* Neck contrast shadowing */}
        <path d="M182,228 L200,255 L218,228 Z" fill="#BA7559" opacity="0.4" />

        {/* Face Oval Shape (South Asian skin tone, matching portrait) */}
        <path d="M162,125 C162,125 158,210 200,210 C242,210 238,125 238,125 C238,125 238,105 200,105 C162,105 162,125 162,125 Z" fill="#EC9E7C" />

        {/* Ears */}
        <circle cx="159" cy="165" r="9" fill="#EC9E7C" />
        <circle cx="241" cy="165" r="9" fill="#EC9E7C" />

        {/* Hair - Short dark hair parted on the side, elegantly styled back */}
        <path d="M152,130 C150,85 190,85 200,85 C215,85 248,80 248,120 C248,150 236,135 236,135 C236,135 220,115 196,115 C175,115 154,124 154,124 Z" fill="#141416" />
        {/* Hair sweep and side lock details matching the style in image */}
        <path d="M154,124 C150,110 165,100 185,100 C210,100 235,95 244,115 C240,110 220,106 195,108 C175,110 160,118 154,124 Z" fill="#242429" />
        <path d="M156,128 Q159,145 159,150 Q162,140 162,132" fill="#141416" />

        {/* Eyebrows */}
        <path d="M172,148 Q183,142 192,148" stroke="#121214" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M228,148 Q217,142 208,148" stroke="#121214" strokeWidth="3.5" strokeLinecap="round" fill="none" />

        {/* Eyes (Calm, friendly, looking forward) */}
        <ellipse cx="182" cy="158" rx="5" ry="6" fill="#121214" />
        <ellipse cx="218" cy="158" rx="5" ry="6" fill="#121214" />
        
        {/* Catchlight reflections */}
        <circle cx="180.5" cy="156.5" r="1.5" fill="#FFFFFF" />
        <circle cx="216.5" cy="156.5" r="1.5" fill="#FFFFFF" />

        {/* Nose structure */}
        <path d="M200,158 Q204,174 199,176" stroke="#BA7559" strokeWidth="2.5" strokeLinecap="round" fill="none" />

        {/* Lips with confident subtle smile */}
        <path d="M187,188 Q200,198 213,188" stroke="#A84C45" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M191,189 Q200,194 209,189" stroke="#CF6860" strokeWidth="2.5" strokeLinecap="round" fill="none" />

        {/* Crisp Clean White Collared Shirt */}
        <path d="M152,250 L248,250 L238,295 L162,295 Z" fill="#FFFFFF" />
        {/* V-neck collar & overlap folds */}
        <path d="M182,250 L200,285 L177,275 Z" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
        <path d="M218,250 L200,285 L223,275 Z" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
        {/* Elegant gold chain necklace */}
        <path d="M191,244 Q200,252 209,244" stroke="#F59E0B" strokeWidth="1.8" fill="none" opacity="0.9" />

        {/* High-Contrast Corporate Black Blazer / Suit Jacket */}
        {/* Shoulders and sleeves matching the image stance */}
        <path d="M115,310 C115,268 148,250 178,250 L222,250 C252,250 285,268 285,310 L285,400 L115,400 Z" fill="#18181B" opacity="0.98" />
        
        {/* Dark Blazer Lapels */}
        <path d="M178,250 L195,315 L160,330 L150,305 Z" fill="#27272A" stroke="#18181B" strokeWidth="2.5" />
        <path d="M222,250 L205,315 L240,330 L250,305 Z" fill="#27272A" stroke="#18181B" strokeWidth="2.5" />

        {/* Soft jacket shadow highlights */}
        <path d="M115,315 C115,280 135,265 155,260" stroke="#3F3F46" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M285,315 C285,280 265,265 245,260" stroke="#3F3F46" strokeWidth="2" strokeLinecap="round" fill="none" />
      </g>

      <defs>
        <radialGradient id="sun-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FB923C" />
          <stop offset="100%" stopColor="#FB923C" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}
