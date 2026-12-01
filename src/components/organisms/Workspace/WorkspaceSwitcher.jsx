import { Loader } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useFetchWorkspace } from "@/hooks/apis/workspaces/useFetchWorkspace";
import { useGetWorkspaceById } from "@/hooks/apis/workspaces/useGetWorkspaceById";

export const WorkspaceSwitcher = () => {
  const navigate = useNavigate();

  const { workspaceId } = useParams();

  const { isFetching, workspace } = useGetWorkspaceById(workspaceId);

  const { workspaces, isFetching: isFetchingWorkspace } = useFetchWorkspace();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            aria-label="Switch workspace"
            className="relative size-9 overflow-hidden bg-[#ababad] text-xl font-semibold text-slate-800 hover:bg-[#ababad]/80"
          />
        }
      >
        {isFetching ? (
          <Loader className="size-5 animate-spin" />
        ) : (
          workspace?.name?.charAt(0).toUpperCase()
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent className="min-w-56">
        <DropdownMenuItem className="cursor-pointer flex-col justify-start items-start">
          {workspace?.name}
          <span className="text-xs text-muted-foreground">
            (Active Workspace)
          </span>
        </DropdownMenuItem>
        {isFetchingWorkspace ? (
          <Loader className="size-5 animate-spin" />
        ) : (
          workspaces?.map((workspace) => {
            if (workspace._id === workspaceId) {
              return null;
            }
            return (
              <DropdownMenuItem
                className="cursor-pointer flex-col justify-start items-start"
                onClick={() => navigate(`/workspaces/${workspace._id}`)}
                key={workspace._id}
              >
                <p className="truncate">{workspace?.name}</p>
              </DropdownMenuItem>
            );
          })
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
