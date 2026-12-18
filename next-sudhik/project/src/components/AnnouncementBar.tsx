


"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const BAR_H = 36;

const MESSAGES = [
  "🚚 FREE Delivery on All Prepaid Orders",
  "🎁 Get 10% OFF on Orders Above ₹999 | Use Code: SHUDDHIK10",
];

export default function AnnouncementBar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => setHidden(window.scrollY > 10);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--announce-h",
      hidden ? "0px" : `${BAR_H}px`
    );
  }, [hidden]);

  return (
    <div
      style={{ height: BAR_H }}
      className={`fixed top-0 left-0 right-0 z-[60] flex items-center overflow-hidden bg-[#C2410C] text-white transition-transform duration-300 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="announcement-marquee flex w-max items-center">
        {[...MESSAGES, ...MESSAGES, ...MESSAGES, ...MESSAGES].map(
          (message, index) => (
            <Link
              key={index}
              href="/products"
              className="whitespace-nowrap px-8 text-xs font-semibold sm:text-sm hover:underline"
            >
              {message}
              <span className="mx-6 opacity-70">✦</span>
            </Link>
          )
        )}
      </div>

      <style jsx>{`
        .announcement-marquee {
          animation: marquee 25s linear infinite;
        }

        .announcement-marquee:hover {
          animation-play-state: paused;
        }

        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .announcement-marquee {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
