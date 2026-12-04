import { Button } from "@/components/ui/button";
import { useCurrentWorkspace } from "@/hooks/apis/workspaces/useCurrentWorkspace";
import { useGetWorkspaceById } from "@/hooks/apis/workspaces/useGetWorkspaceById";
import { useEffect } from "react";
import { useParams } from "react-router";
import { InfoIcon, LucideLoader2, SearchIcon } from "lucide-react";

export const WorkspaceNavbar = () => {
  const { workspaceId } = useParams();
  const { workspace, isFetching } = useGetWorkspaceById(workspaceId);
  const { setCurrentWorkspace } = useCurrentWorkspace();

  useEffect(() => {
    if (workspace) {
      setCurrentWorkspace(workspace);
    }
  }, [workspace, setCurrentWorkspace]);

  return (
    <nav className="flex h-12 w-full items-center border-b border-white/10 bg-[#350d36] px-4">
      <div className="flex flex-1 justify-center">
        <Button
          type="button"
          aria-label={`Search ${workspace?.name || "workspace"}`}
          className="flex h-8 w-full max-w-md items-center justify-start gap-2 rounded-lg border border-white/10 bg-white/10 px-3 text-sm font-normal text-white/80 hover:bg-white/15 hover:text-white"
        >
          {isFetching ? (
            <LucideLoader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <SearchIcon className="size-4" aria-hidden="true" />
          )}
          <span className="truncate">
            Search {workspace?.name || "Workspace"}
          </span>
          <kbd className="ml-auto hidden rounded border border-white/15 px-1.5 py-0.5 text-[10px] text-white/60 sm:inline">
            Ctrl K
          </kbd>
        </Button>
      </div>
      <div className="flex w-9 justify-end">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="Workspace information"
          className="text-white hover:bg-white/10 hover:text-white"
        >
          <InfoIcon aria-hidden="true" />
        </Button>
      </div>
    </nav>
  );
};
