import React from "react";

export default function Creations() {
  const imagesAssets = [
    {
      imageName: "deep-earth",
      displayName: ["DEEP", "EARTH"],
    },
    {
      imageName: "night-arcade",
      displayName: ["NIGHT", "ARCADE"],
    },
    {
      imageName: "soccer-team",
      displayName: ["SOCCER", "TEAM VR"],
    },
    {
      imageName: "grid",
      displayName: ["THE", "GRID"],
    },
    {
      imageName: "from-above",
      displayName: ["FROM UP", "ABOVE VR"],
    },
    {
      imageName: "pocket-borealis",
      displayName: ["POCKET", "BOREALIS"],
    },
    {
      imageName: "curiosity",
      displayName: ["THE", "CURIOSITY"],
    },
    {
      imageName: "fisheye",
      displayName: ["MAKE IT", "FISHEYE"],
    },
  ];

  return (
    <div className="mb-32 mt-32">
      <div className="container mx-auto mb-16 max-w-screen-lg px-8 text-center md:flex md:justify-between">
        <h2 className="self-end text-4xl font-extralight">OUR CREATIONS</h2>
        <button className="hidden border-2 border-black px-8 py-2 text-lg font-medium transition-all duration-300 hover:bg-black hover:text-white md:block">
          SEE ALL
        </button>
      </div>

      <div className="container mx-auto max-w-screen-lg px-8">
        <div className="m-0 grid w-full grid-cols-1 grid-rows-8 md:grid-cols-4 md:grid-rows-2 md:justify-items-center md:gap-5 lg:grid-cols-4 lg:gap-6">
          {/*  <div className="mb-8 text-white text-left text-2xl h-44 p-6 flex justify-start items-end bg-[url('/assets/images/mobile/image-deep-earth.jpg')] bg-no-repeat bg-center  hover:cursor-pointer hover:">
        DEEP <br/> EARTH
        </div> */}

          {imagesAssets.map(function (image) {
            return (
              <div className="before:content-['']hover:cursor-pointer relative mb-8 w-full cursor-pointer before:pointer-events-none before:absolute before:left-0 before:top-0 before:h-full before:w-full before:bg-gradient-to-r before:from-[rgba(0,0,0,0.61)] before:to-[rgba(0,0,0,0)] md:before:bg-gradient-to-t md:before:from-[rgba(0,0,0,0.61)] md:before:to-[rgba(0,0,0,0)]">
                <picture className="peer block">
                  <source
                    className=""
                    media="(min-width:768px)"
                    srcset={`/assets/images/desktop/image-${image.imageName}.jpg`}
                  />
                  <img
                    className="peer w-full transition-all duration-300 hover:opacity-30"
                    src={`/assets/images/mobile/image-${image.imageName}.jpg`}
                  />
                </picture>

                <div className="pointer-events-none absolute bottom-6 left-6 text-left text-2xl font-thin tracking-widest text-white transition-colors duration-500 peer-hover:text-black sm:bottom-8 sm:left-8 sm:text-3xl md:bottom-6 md:left-6 md:text-2xl lg:bottom-8 lg:left-8 lg:text-3xl">
                  {image.displayName.map(function (displayName) {
                    return (
                      <>
                        {displayName}
                        <br></br>
                      </>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <button className="mx-auto block border-2 border-black px-8 py-2 text-lg font-medium transition-all duration-300 hover:bg-black hover:text-white md:hidden">
          SEE ALL
        </button>
      </div>
    </div>
  );
}
