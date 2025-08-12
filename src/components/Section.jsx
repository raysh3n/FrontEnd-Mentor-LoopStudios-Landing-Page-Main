import React from "react";

export default function Section() {
  return (
    <div className="container mx-auto mt-32 max-w-screen-lg px-8 md:grid md:grid-cols-6 md:grid-rows-1 xl:relative">
      <div className="border-2 border-none border-black md:col-start-1 md:col-end-4 xl:col-end-5">
        <picture className="">
          <source
            className=""
            media="(min-width:1024px)"
            srcset="/assets/images/desktop/image-interactive.jpg"
          />
          <img
            className="block h-full w-full object-fill"
            src="/assets/images/mobile/image-interactive.jpg"
          />
        </picture>
      </div>
      <div className="border-2 border-none border-lime-700 bg-white md:col-start-4 md:col-end-7 md:grid md:items-center xl:absolute xl:self-end">
        <div className="mx-auto border-2 border-none border-red-600 md:w-11/12 xl:w-full xl:pl-16 xl:pt-16">
          <h2 className="border-2 border-none border-black px-4 py-5 pb-5 text-center text-4xl font-thin text-zinc-800 md:text-4xl xl:p-0 xl:pb-6 xl:text-left xl:text-5xl">
            THE LEADER IN INTERACTIVE VR
          </h2>
          <p className="border-2 border-none border-black px-16 text-center font-alata text-gray-400 md:mt-0 md:px-6 xl:p-0 xl:text-left xl:text-lg">
            {" "}
            Founded in 2011, Loopstudios has been producing world - class
            virtual reality projects for some of the best companies around the
            globe.Our award - winning creations have transformed businesses
            through digital experiences that bind to their brand.
          </p>
        </div>
      </div>
    </div>
  );
}
