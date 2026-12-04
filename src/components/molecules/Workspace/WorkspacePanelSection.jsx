import { PlusIcon } from "lucide-react";
import { useState } from "react";
import { FaCaretDown, FaCaretRight } from "react-icons/fa";

import { Button } from "@/components/ui/button";

export const WorkspacePanelSection = ({ children, label, onIconClick }) => {
  const [open, setOpen] = useState(true);

  return (
    <div className="flex flex-col mt-3 px-2">
      <div className="flex items-center px-3.5 group">
        <Button
          onClick={() => setOpen(!open)}
          type="button"
          variant="ghost"
          aria-label={`${open ? "Collapse" : "Expand"} ${label}`}
          className="size-6 p-0.5 text-sm text-white/70 hover:bg-white/10 hover:text-white"
        >
          {open ? (
            <FaCaretDown className="size-4" />
          ) : (
            <FaCaretRight className="size-4" />
          )}
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => setOpen(!open)}
          className="h-7 min-w-0 flex-1 justify-start overflow-hidden px-1 text-sm text-white/75 hover:bg-transparent hover:text-white"
        >
          <span className="truncate">{label}</span>
        </Button>

        {onIconClick && (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={onIconClick}
            aria-label={`Add ${label.toLowerCase()}`}
            title={`Add ${label.toLowerCase()}`}
            className="ml-auto size-7 text-white/75 hover:bg-white/10 hover:text-white"
          >
            <PlusIcon className="size-4" />
          </Button>
        )}
      </div>
      {open && <div className="mt-1 flex flex-col gap-0.5">{children}</div>}
    </div>
  );
};
