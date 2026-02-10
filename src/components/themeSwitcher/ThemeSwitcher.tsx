// 'use client'; // uncomment this line if you're using Next.js App Directory Setup

// components/ThemeSwitcher.tsx
import {useTheme} from "@heroui/use-theme";
import {Button} from "@heroui/button";
import {Tooltip} from "@heroui/tooltip";

const SunIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-6.364-.386l1.591-1.591M5.25 12H3m.386-6.364l1.591 1.591M15.75 2.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM12 13.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
  </svg>
);

const MoonIcon = () => (
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
    <path d="M21.752 15.002A9.718 9.718 0 1 1 8.998 2.248a9.723 9.723 0 0 1 12.754 12.754z" />
  </svg>
);

export const ThemeSwitcher = () => {
  const { theme, setTheme } = useTheme()

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light")
  }

  return (
    <Tooltip content={theme === "light" ? "Switch to dark mode" : "Switch to light mode"} color="default">
      <Button
        isIconOnly
        className="relative w-10 h-10 rounded-full bg-gradient-to-br from-yellow-200/80 via-yellow-100/60 to-orange-200/80 dark:from-slate-700 dark:via-slate-800 dark:to-slate-900 text-foreground dark:text-yellow-300 shadow-md dark:shadow-lg hover:shadow-lg dark:hover:shadow-yellow-500/20 transition-all duration-300 hover:scale-110 active:scale-95"
        onClick={toggleTheme}
        aria-label="Toggle theme"
        size="lg"
      >
        <span className="transition-transform duration-500 inline-block">
          {theme === "light" ? <MoonIcon /> : <SunIcon />}
        </span>
      </Button>
    </Tooltip>
  )
};