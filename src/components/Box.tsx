import { ReactNode } from "react";

interface BoxProps {
  icon: ReactNode;
  label: string;
  rounded?: string;
  active?: boolean; // Indicates if this box is the active section
}

const Box = ({ icon, label, rounded, active }: BoxProps) => {
  return (
    <div
      className={`border-2 border-accent-3 w-52 h-52 flex flex-col items-center justify-center cursor-pointer 
                  transform hover:scale-105 transition-all duration-500 group ${rounded} rounded-md
                  ${
                    active
                      ? "border-foreground border-4 scale-105"
                      : "text-accent-3"
                  } 
                  hover:bg-accent-3 hover:text-accent-1`}
    >
      {/* Icon */}
      {icon && (
        <span className="w-14 h-14 flex items-center justify-center [&>svg]:w-16 [&>svg]:h-16 mb-6 text-current">
          {icon}
        </span>
      )}

      {/* Label */}
      <span className="text-lg font-semibold">{label}</span>
    </div>
  );
};

export default Box;
