import { TTGLogo } from "./TTGLogo";

export const BrandSection = () => {
  return (
    <div className="flex items-center gap-3 w-fit">
      <TTGLogo />
      <div className="flex flex-col">
        <p className="font-bold text-lg bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent hidden sm:block animate-gradient">
          TimeTable Generator
        </p>
        <span className="text-xs text-gray-500 dark:text-gray-400 hidden sm:block">
          Generate your time table
        </span>
      </div>
    </div>
  );
};
