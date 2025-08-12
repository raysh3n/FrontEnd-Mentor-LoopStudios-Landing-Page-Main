import React from "react";

export default function Footer() {
  const links = ["About", "Careers", "Events", "Product", "Support"];

  return (
    <div className="bg-black text-white">
      <div className="container mx-auto flex max-w-screen-lg flex-col justify-center gap-12 px-8 py-16 md:justify-between lg:flex-row">
        <div className="flex flex-col gap-12 text-center md:gap-4">
          <a href="#" className="mx-auto block lg:mx-0">
            <img src="/assets/images/logo.svg" />
          </a>
          <div className="flex flex-col gap-4 text-lg md:flex-row md:justify-center">
            {links.map(function (el) {
              return (
                <div className="pointer">
                  <a
                    href="#"
                    className="relative pb-1 before:absolute before:bottom-0 before:left-1/2 before:h-[2px] before:w-0 before:-translate-x-1/2 before:bg-white before:transition-all before:duration-300 before:content-[''] hover:before:w-[60%]"
                  >
                    {el}
                    {/* <div className="absolute left-1/2 top-0 hidden h-full w-[60%] -translate-x-1/2 border-b-2 border-white group-hover:block"></div>*/}
                  </a>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:items-end">
          <div className="flex items-end justify-center gap-4">
            <a className="relative cursor-pointer pb-2 before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-0 before:bg-white before:transition-all before:duration-300 before:content-[''] hover:before:w-full">
              <img className="" src="/assets/images/icon-facebook.svg" />
            </a>
            <a className="relative cursor-pointer pb-2 before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-0 before:bg-white before:transition-all before:duration-300 before:content-[''] hover:before:w-full">
              {" "}
              <img className="" src="/assets/images/icon-twitter.svg" />
            </a>
            <a className="relative cursor-pointer pb-2 before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-0 before:bg-white before:transition-all before:duration-300 before:content-[''] hover:before:w-full">
              {" "}
              <img className="" src="/assets/images/icon-pinterest.svg" />
            </a>
            <a className="relative cursor-pointer pb-2 before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-0 before:bg-white before:transition-all before:duration-300 before:content-[''] hover:before:w-full">
              {" "}
              <img className="" src="/assets/images/icon-instagram.svg" />
            </a>
          </div>

          <div className="text-center font-alata font-semibold text-[#ffffffa3]">
            © 2021 LoopStudios. All rights reserved.
          </div>
        </div>
      </div>
    </div>
  );
}
