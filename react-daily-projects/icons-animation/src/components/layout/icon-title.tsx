// IconTile.tsx
import clsx from "clsx";
import { motion } from "framer-motion"; 
    
type Props = {
  icon: React.ElementType;
  label: string;
  variant?: "default" | "danger" | "success";
  onClick?: () => void;
};

export const IconTile = ({ icon: Icon, label, variant, onClick }: Props) => {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 300 }}
      onClick={onClick}
      className={clsx(
        "group relative flex h-14 w-14 sm:h-16 sm:w-16 md:h-20 md:w-20 cursor-pointer items-center justify-center rounded-xl sm:rounded-2xl",
        "bg-card",
        "shadow-sm hover:shadow-xl",
        "border border-border hover:border-border",
        variant === "danger" &&
          "hover:bg-destructive hover:text-destructive-foreground"
      )}
    >
      {/* Hover background */}
      <div className="absolute inset-0 rounded-xl sm:rounded-2xl opacity-0 transition group-hover:opacity-100 bg-gradient-to-br from-primary to-secondary" />

      {/* Icon */}
      <Icon className="relative z-10 h-5 w-5 sm:h-6 sm:w-6 text-foreground" />

      {/* Tooltip */}
      <span className="absolute -bottom-6 sm:-bottom-7 scale-95 opacity-0 transition group-hover:opacity-100 text-[10px] sm:text-xs text-muted-foreground whitespace-nowrap">
        {label}
      </span>
    </motion.div>
  );
};
