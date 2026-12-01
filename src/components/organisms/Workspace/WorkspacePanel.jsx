import WorkspacePanelHeader from "@/components/molecules/Workspace/WorkspacePanelHeader";
import { useGetWorkspaceById } from "@/hooks/apis/workspaces/useGetWorkspaceById";
import { AlertTriangleIcon, Loader } from "lucide-react";
import { useParams } from "react-router";

const WorkspacePanel = () => {
  const { workspaceId } = useParams();
  const { workspace, isPending, isSuccess } = useGetWorkspaceById(workspaceId);
  if (isPending) {
    return (
      <div
        role="status"
        className="flex h-full min-h-0 items-center justify-center bg-[#3f0e40] text-white"
      >
        <Loader className="size-6 animate-spin" aria-hidden="true" />
        <span className="sr-only">Loading workspace</span>
      </div>
    );
  }
  if (!isSuccess) {
    return (
      <div
        role="alert"
        className="flex h-full min-h-0 flex-col items-center justify-center gap-2 bg-[#3f0e40] px-4 text-center text-sm text-white/80"
      >
        <AlertTriangleIcon className="size-6" aria-hidden="true" />
        <span>Unable to load this workspace.</span>
      </div>
    );
  }
  return (
    <div className="flex h-full min-h-0 flex-col bg-[#3f0e40] text-white">
      <WorkspacePanelHeader workspace={workspace} />
    </div>
  );
};

export default WorkspacePanel;
