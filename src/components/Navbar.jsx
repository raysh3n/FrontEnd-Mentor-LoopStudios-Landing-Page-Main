import React from "react";

export default function Navbar({ isMobileMenuOpen, handleToggleNav }) {
  const links = ["About", "Careers", "Events", "Products", "Support"];

  return (
    <>
      <nav
        className={`b-2 container relative left-0 right-0 top-0 z-10 mx-auto flex max-w-screen-lg justify-between px-8 pt-14 ${isMobileMenuOpen ? "bg-black" : null}`}
      >
        <a href="#">
          <img src="/assets/images/logo.svg" />
        </a>
        <button
          className="navbar-icon relative h-6 w-6 md:hidden"
          onClick={handleToggleNav}
        >
          {/* <img
            className={`py-1 ${isMobileMenuOpen ? "mr-4" : ""}`}
            src={
              isMobileMenuOpen
                ? "/assets/images/icon-close.svg"
                : "/assets/images/icon-hamburger.svg"
            }
            onClick={handleToggleNav}
          />*/}

          <img
            src="/assets/images/icon-hamburger.svg"
            className={`absolute inset-0 transition-opacity duration-100 ${
              isMobileMenuOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <img
            src="/assets/images/icon-close.svg"
            className={`absolute inset-0 transition-opacity duration-100 ${
              isMobileMenuOpen ? "opacity-100" : "opacity-0"
            }`}
          />
        </button>

        <div className="hidden md:flex md:gap-6">
          {links.map(function (el) {
            return (
              <div className="font-normal text-white">
                <a
                  href=""
                  className="relative cursor-pointer pb-2 before:bottom-0 before:left-1/2 before:h-[3px] before:w-0 before:-translate-x-1/2 before:bg-white before:transition-all before:duration-300 before:content-[''] hover:before:absolute hover:before:w-[50%]"
                >
                  {el}
                </a>
              </div>
            );
          })}
        </div>
      </nav>
    </>
  );
}
