import { FiArrowLeft } from "react-icons/fi";

interface BackButtonProps {
  text?: string;
  onClick?: () => void;
}

const BackButton = ({
  text = "Back",
  onClick,
}: BackButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
      mb-10
        inline-flex
        items-center
        gap-2
        rounded-lg
        border
        border-violet-200
        bg-violet-50
        px-3
        py-2
        text-sm
        font-medium
        text-violet-700
        transition-all
        duration-200
        hover:bg-violet-100
        hover:border-violet-300
        active:scale-95
      "
    >
      <FiArrowLeft size={16} />

      <span>{text}</span>
    </button>
  );
};

export default BackButton;