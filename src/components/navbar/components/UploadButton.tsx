import { Button } from "@heroui/button";
import { UploadIcon } from "../icons/SearchIcon";

export const UploadButton = () => {
  return (
    <Button
      color="primary"
      variant="shadow"
      size="md"
      className="font-semibold bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg shadow-blue-500/25 dark:shadow-blue-500/15 hover:shadow-xl hover:shadow-blue-500/35 active:scale-95 group"
      startContent={<UploadIcon />}
    >
      Upload Courses CSV
    </Button>
  );
};
