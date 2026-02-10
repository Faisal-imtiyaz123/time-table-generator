import { Input } from "@heroui/input";
import { SearchIcon } from "../icons/SearchIcon";

interface SearchInputProps {
  isOpen?: boolean;
  onFocus?: () => void;
  onBlur?: () => void;
}

export const SearchInput = ({ isOpen = false, onFocus, onBlur }: SearchInputProps) => {
  return (
    <div className={`hidden md:block transition-all duration-300 ${isOpen ? "w-64" : "w-48"}`}>
      <Input
        classNames={{
          base: "transition-all duration-300",
          mainWrapper: "h-full",
          input: "text-sm placeholder:text-gray-500 dark:placeholder:text-gray-400",
          inputWrapper: "h-full font-normal backdrop-blur-xl bg-white/25 dark:bg-white/15 hover:bg-white/35 dark:hover:bg-white/25 transition-all duration-300 border border-white/50 dark:border-white/30 rounded-xl shadow-lg hover:shadow-xl focus-within:shadow-2xl focus-within:bg-white/40 focus-within:border-blue-400/50 dark:focus-within:border-blue-300/50",
        }}
        placeholder="Search Courses..."
        size="md"
        startContent={<SearchIcon />}
        type="search"
        onFocus={onFocus}
        onBlur={onBlur}
      />
    </div>
  );
};
