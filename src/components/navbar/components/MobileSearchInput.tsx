import { Input } from "@heroui/input";
import { SearchIcon } from "../icons/SearchIcon";

interface MobileSearchInputProps {
  onBlur?: () => void;
}

export const MobileSearchInput = ({ onBlur }: MobileSearchInputProps) => {
  return (
    <div className="mt-3 md:hidden animate-slideDown">
      <Input
        classNames={{
          inputWrapper: "backdrop-blur-2xl bg-white/30 dark:bg-white/20 border border-white/40 dark:border-white/30 rounded-xl shadow-xl",
        }}
        placeholder="Search schedules..."
        size="sm"
        fullWidth
        startContent={<SearchIcon />}
        onBlur={onBlur}
      />
    </div>
  );
};
