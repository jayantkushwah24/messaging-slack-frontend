import { Button } from "@/components/ui/button";
import { useGetWorkspaceById } from "@/hooks/apis/workspaces/useGetWorkspaceById";
import { InfoIcon, LucideLoader2, SearchIcon } from "lucide-react";
import { useParams } from "react-router";

export const WorkspaceNavbar = () => {
  const { workspaceId } = useParams();
  const { workspace, isFetching } = useGetWorkspaceById(workspaceId);

  return (
    <nav className="flex h-10 w-full items-center bg-[#350d36] px-4">
      <div className="flex flex-1 justify-center">
        <Button className="flex h-7 items-center gap-2 rounded-md bg-white/10 px-4 text-sm font-medium text-white hover:bg-white/20">
          {isFetching ? (
            <LucideLoader2 className="size-4 animate-spin" />
          ) : (
            <SearchIcon className="size-4" />
          )}
          <span>Search {workspace?.name || "Workspace"}</span>
        </Button>
      </div>
      <div className="flex w-7 justify-end">
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Workspace information"
          className="text-white hover:bg-white/10 hover:text-white"
        >
          <InfoIcon />
        </Button>
      </div>
    </nav>
  );
};
