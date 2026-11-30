import { Button } from "@/components/ui/button";

export const SidebarButton = ({ Icon, label }) => {
  return (
    <div className="group flex flex-col items-center justify-center gap-y-0.5">
      <Button
        type="button"
        variant="ghost"
        aria-label={label}
        className="size-10 rounded-xl bg-transparent p-2 text-white hover:bg-white/10 hover:text-white focus-visible:ring-white/50"
      >
        <Icon className="size-5 transition-transform group-hover:scale-110" />
      </Button>
      <span className="text-center text-[10px] leading-tight text-white/80 group-hover:text-white">
        {label}
      </span>
    </div>
  );
};
