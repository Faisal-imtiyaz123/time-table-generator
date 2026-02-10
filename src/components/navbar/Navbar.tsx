import { useState, useEffect } from "react";
import { ThemeSwitcher } from "../themeSwitcher/ThemeSwitcher";
import { BrandSection, UploadButton, SearchInput, MobileSearchButton, MobileSearchInput } from "./components";
import { GlassEffect, FloatingOrbs, AnimatedBorder } from "./effects";
import EditSlotsButton from "./components/EditSlotsButton";

export default function NavbarComponent() {
  const [scrolled, setScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="sticky top-0 z-50 w-full  py-3 bg-gradient-to-b from-white/10 to-transparent dark:from-white/5 dark:to-transparent">
      <div className="w-full">
        <div className="relative overflow-hidden rounded-3xl group">
          <GlassEffect />
          <FloatingOrbs />
          <AnimatedBorder />
          <div className="relative px-5 md:px-8 py-3 flex items-center justify-between">
            <BrandSection />
            <div className="flex items-center gap-3 flex-1 justify-center mx-4 md:mx-8">
              <UploadButton />
              <EditSlotsButton/>
              <SearchInput
                isOpen={isSearchOpen}
                onFocus={() => setIsSearchOpen(true)}
                onBlur={() => setIsSearchOpen(false)}
              />
              <MobileSearchButton onPress={() => setIsSearchOpen(!isSearchOpen)} />
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <ThemeSwitcher />
              </div>
            </div>
          </div>
        </div>

        {isSearchOpen && <MobileSearchInput onBlur={() => setIsSearchOpen(false)} />}
      </div>
    </nav>
  );
}