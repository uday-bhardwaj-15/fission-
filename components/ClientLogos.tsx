"use client";

import { useEffect, useState } from "react";

export default function ClientLogos() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById("client-logos");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const clients = [
    { name: "Choice", logo: "CHOICE" },
    { name: "Indium", logo: "INDIUM" },
    { name: "Star", logo: "★ Star" },
    { name: "P&G", logo: "P&G" },
    { name: "FABT", logo: "FABT" },
    { name: "KPIT", logo: "KPIT" },
    { name: "TATA", logo: "TATA" },
    { name: "ICA", logo: "ICA" },
  ];

  // Duplicate the list so it loops smoothly
  const logos = [...clients, ...clients];

  return (
    <section
      id="client-logos"
      className="py-16 lg:py-24 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-12 transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            Your trusted UI UX design agency.
          </p>
        </div>

        {/* Slider container */}
        <div className="relative w-full overflow-hidden">
          <div
            className="flex animate-slide gap-16"
            style={{ animationPlayState: isVisible ? "running" : "paused" }}
          >
            {logos.map((client, index) => (
              <div
                key={index}
                className="flex items-center justify-center min-w-[150px]"
              >
                <div className="text-xl lg:text-2xl font-bold text-gray-400 dark:text-gray-600 hover:text-gray-600 dark:hover:text-gray-400 transition-colors duration-300 cursor-pointer">
                  {client.logo}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Custom animation */}
      <style jsx>{`
        @keyframes slide {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-slide {
          animation: slide 20s linear infinite;
        }
      `}</style>
    </section>
  );
}
