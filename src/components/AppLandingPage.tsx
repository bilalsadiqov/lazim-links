"use client";

import Image from "next/image";
import Link from "next/link";

interface AppLandingPageProps {
  variant: "customer" | "business";
  appStoreUrl: string;
  playStoreUrl: string;
  instagramUrl: string;
  facebookUrl?: string;
  websiteUrl: string;
}

export default function AppLandingPage({
  variant,
  appStoreUrl,
  playStoreUrl,
  instagramUrl,
  websiteUrl,
}: AppLandingPageProps) {
  const isCustomer = variant === "customer";
  
  return (
    <div className="min-h-screen min-h-dvh flex flex-col font-[var(--font-poppins)]">
      {/* Header with beige background */}
      <div 
        className="w-full pt-10 pb-16 flex flex-col items-center justify-center"
        style={{ 
          background: 'linear-gradient(180deg, #e8dcc8 0%, #f0e8dc 100%)',
          borderBottomLeftRadius: '0',
          borderBottomRightRadius: '0'
        }}
      >
        {/* Logo */}
        <div className="animate-scale-in opacity-0 delay-100">
          <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-white shadow-lg flex items-center justify-center overflow-hidden">
            <Image
              src="/logo.svg"
              alt="Lazım Logo"
              width={128}
              height={128}
              className="w-24 h-24 md:w-28 md:h-28 object-contain"
              priority
            />
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 bg-[#f8f8f8] px-6 py-8 flex flex-col items-center gap-2.5">
        {/* Title */}
        <h1 className="text-2xl md:text-3xl font-bold text-[#0062f4] text-center mb-8 animate-fade-in-up opacity-0 delay-200 py-[23px]">
          Xidmətləri sizə
          <br />
          gətirdik !
        </h1>

        {/* Store buttons */}
        <div className="w-full max-w-xs flex flex-col justify-center items-start gap-2.5 py-5 animate-fade-in-up opacity-0 delay-300">
          {/* App Store button */}
          <a
            href={appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-start gap-4 w-full bg-white rounded-2xl px-5 py-4 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            <div className="w-12 h-12 flex-shrink-0">
              <svg viewBox="0 0 48 48" className="w-full h-full">
                <rect width="48" height="48" rx="10" fill="#0D7CF2"/>
                <path d="M24.4 14.6c.7-1.3 1.9-2.3 3.2-2.9-.1 1.4-.5 2.6-1.3 3.6-.8 1-2 1.8-3.2 1.7.1-1.3.6-2.4 1.3-2.4zm4.9 3.9c-1.8.1-3.3 1-4.2 1s-2.2-.9-3.6-.9c-1.9 0-3.6 1.1-4.5 2.7-1.9 3.3-.5 8.2 1.4 10.9.9 1.3 2 2.8 3.5 2.7 1.4-.1 1.9-.9 3.6-.9s2.1.9 3.6.9 2.4-1.3 3.3-2.6c.7-1 1.2-2.1 1.5-3.3-1.8-.7-3-2.5-3-4.6 0-1.8.9-3.4 2.4-4.3-1-.9-2.4-1.6-4-1.6z" fill="white"/>
              </svg>
            </div>
            <span className="text-lg font-semibold text-gray-800 flex flex-wrap">App Store</span>
          </a>

          {/* Play Store button */}
          <a
            href={playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 w-full bg-white rounded-2xl px-5 py-4 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            <div className="w-12 h-12 flex-shrink-0">
              <svg viewBox="0 0 48 48" className="w-full h-full">
                <rect width="48" height="48" rx="10" fill="white" stroke="#e5e7eb" strokeWidth="1"/>
                <path d="M14 10.5v27l13.5-13.5L14 10.5z" fill="#4285F4"/>
                <path d="M14 10.5l13.5 13.5 6-6-15-10.5a2.5 2.5 0 00-4.5 3z" fill="#EA4335"/>
                <path d="M14 37.5l15-10.5-6-6L14 34.5v3z" fill="#34A853"/>
                <path d="M33.5 17l-6 6 6 6 3.5-2.5a2.5 2.5 0 000-4.2L33.5 17z" fill="#FBBC05"/>
              </svg>
            </div>
            <span className="text-lg font-semibold text-gray-800">Play Store</span>
          </a>
        </div>

        {/* Social media links */}
        <div className="flex items-center justify-center gap-6 mt-10 animate-fade-in-up opacity-0 delay-400">
          {/* Instagram */}
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 flex items-center justify-center rounded-full hover:scale-110 transition-transform duration-200"
            aria-label="Instagram"
          >
            <svg viewBox="0 0 48 48" className="w-9 h-9">
              <defs>
                <linearGradient id="instagram-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FFDC80"/>
                  <stop offset="25%" stopColor="#F77737"/>
                  <stop offset="50%" stopColor="#E1306C"/>
                  <stop offset="75%" stopColor="#C13584"/>
                  <stop offset="100%" stopColor="#833AB4"/>
                </linearGradient>
              </defs>
              <rect width="48" height="48" rx="12" fill="url(#instagram-gradient)"/>
              <rect x="12" y="12" width="24" height="24" rx="6" stroke="white" strokeWidth="2.5" fill="none"/>
              <circle cx="24" cy="24" r="6" stroke="white" strokeWidth="2.5" fill="none"/>
              <circle cx="32" cy="16" r="2" fill="white"/>
            </svg>
          </a>

          {/* Website */}
          <a
            href={`https://${websiteUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 flex items-center justify-center rounded-full hover:scale-110 transition-transform duration-200"
            aria-label="Website"
          >
            <svg viewBox="0 0 48 48" className="w-9 h-9">
              <circle cx="24" cy="24" r="22" fill="#FF5A5F" stroke="#FF5A5F" strokeWidth="2"/>
              <text x="24" y="31" textAnchor="middle" fill="white" fontSize="22" fontWeight="bold" fontFamily="Arial, sans-serif">b</text>
            </svg>
          </a>
        </div>

        {/* Switch to other app */}
        <div className="mt-8 animate-fade-in-up opacity-0 delay-500">
          <Link 
            href={isCustomer ? "/business" : "/"} 
            className="text-sm text-gray-500 hover:text-[#1a3a5c] transition-colors underline underline-offset-2"
          >
            {isCustomer ? "Biznes üçün?" : "Müştəri üçün?"}
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#f8f8f8] pb-6 pt-2 text-center">
        <p className="text-xs text-gray-400">
          © {new Date().getFullYear()} Lazım Services. Bütün hüquqlar qorunur.
        </p>
      </footer>
    </div>
  );
}

