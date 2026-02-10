import { Button } from "@heroui/button";
import { SearchIcon } from "../icons/SearchIcon";

interface MobileSearchButtonProps {
  onPress?: () => void;
}

export const MobileSearchButton = ({ onPress }: MobileSearchButtonProps) => {
  return (
    <Button
      isIconOnly
      variant="light"
      size="sm"
      className="md:hidden bg-white/20 dark:bg-white/15 backdrop-blur-md"
      onPress={onPress}
    >
      <SearchIcon />
    </Button>
  );
};
