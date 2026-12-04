import { cva } from "class-variance-authority";
import { Link, useLocation } from "react-router";

import { cn } from "@/lib/utils";

const sideBarItemVariants = cva(
  "flex h-8 min-w-0 items-center gap-2 overflow-hidden rounded-md px-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50",
  {
    variants: {
      variant: {
        default: "text-white/75 hover:bg-white/10 hover:text-white",
        active: "bg-white/15 font-medium text-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export const SideBarItem = ({
  label,
  to,
  icon: Icon,
  variant = "default",
}) => {
  const { pathname } = useLocation();
  const isActive = Boolean(to && pathname === to);

  if (!to) {
    return (
      <div className={cn(sideBarItemVariants({ variant }))}>
        <Icon className="size-4 shrink-0" aria-hidden="true" />
        <span className="truncate">{label}</span>
      </div>
    );
  }

  return (
    <Link
      aria-current={isActive ? "page" : undefined}
      className={cn(
        sideBarItemVariants({ variant: isActive ? "active" : "default" }),
      )}
      to={to}
    >
      <Icon className="size-4 shrink-0" aria-hidden="true" />
      <span className="truncate">{label}</span>
    </Link>
  );
};
