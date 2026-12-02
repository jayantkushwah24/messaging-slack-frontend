import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/context/useAuth";
import useWorkspacePreferencesModal from "@/hooks/context/useWorkspacePreferencesModal";
import { ChevronDown, ListFilterIcon, SquarePenIcon } from "lucide-react";

const WorkspacePanelHeader = ({ workspace }) => {
  const workspaceMembers = workspace?.members;
  const { auth } = useAuth();
  const isLoggedInUserAdminOfWorkspace =
    Array.isArray(workspaceMembers) &&
    workspaceMembers.some((member) => {
      const memberId = member?.memberId?._id ?? member?.memberId;
      return memberId === auth?.user?._id && member?.role === "admin";
    });
  const {
    setOpenWorkspacePreferencesModal,
    setInitialValue,
    setWorkspaceId,
  } =
    useWorkspacePreferencesModal();

  return (
    <div className="flex h-14 items-center justify-between border-b border-white/10 bg-[#3f0e40] px-3 text-white">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              className="h-9 min-w-0 flex-1 justify-start gap-2 rounded-md px-2 text-base font-semibold text-white hover:bg-white/10 hover:text-white"
            />
          }
        >
          <span className="truncate">{workspace?.name}</span>
          <ChevronDown className="size-4 shrink-0" />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="min-w-56 border border-border bg-popover shadow-lg">
          <DropdownMenuItem className="flex-col items-start gap-0.5 px-3 py-2">
            <span className="font-semibold">{workspace?.name}</span>
            <span className="text-xs text-muted-foreground">
              Active workspace
            </span>
          </DropdownMenuItem>
          {isLoggedInUserAdminOfWorkspace && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="cursor-pointer px-3 py-2"
                onClick={() => {
                  setOpenWorkspacePreferencesModal(true);
                  setInitialValue(workspace?.name);
                  setWorkspaceId(workspace?._id);
                }}
              >
                Preferences
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer px-3 py-2">
                Invite people to {workspace?.name}
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
      <div className="flex shrink-0 items-center gap-1">
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Filter workspace"
          className="rounded-md text-white/80 hover:bg-white/10 hover:text-white focus-visible:ring-white/40"
        >
          <ListFilterIcon />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Compose"
          className="rounded-md text-white/80 hover:bg-white/10 hover:text-white focus-visible:ring-white/40"
        >
          <SquarePenIcon />
        </Button>
      </div>
    </div>
  );
};

export default WorkspacePanelHeader;
