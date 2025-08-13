import React from "react";
import { twMerge } from "tailwind-merge";

export default function Hero({ children, isMobileMenuOpen }) {
  const baseStyle =
    "h-[55rem] w-full   bg-[url('/assets/images/mobile/image-hero.jpg')] md:bg-[url('/assets/images/desktop/image-hero.jpg')] bg-cover bg-center bg-no-repeat";

  const mobileMenuBackground = "w-full h-screen bg-black overflow-hidden";

  //const combinedStyle=twMerge()
  const links = ["ABOUT", "CAREERS", "EVENTS", "PRODUCTS", "SUPPORT"];
  return (
    <div className={` ${isMobileMenuOpen ? mobileMenuBackground : baseStyle}`}>
      {children}

      <div
        className={`container mx-auto w-full max-w-screen-lg px-8 ${isMobileMenuOpen ? "mt-44" : "mt-48"}`}
      >
        {!isMobileMenuOpen ? (
          <div className="border-2 border-white sm:max-w-xl md:max-w-2xl">
            <h1 className="py-6 pl-6 pr-24 text-3xl font-thin text-white xs:text-5xl xs:pr-48 sm:py-10 sm:pl-10 sm:text-5xl md:py-12 md:pl-12 md:text-6xl lg:text-6xl">
              IMMERSIVE EXPERIENCES THAT DELIVER
            </h1>
          </div>
        ) : (
          <div className="flex h-dvh flex-col gap-6 text-3xl">
            {links.map(function (el) {
              return (
                <div className="font-thin text-white">
                  <a href="" className="cursor-pointer">
                    {el}
                  </a>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
