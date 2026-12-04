import {
  AlertTriangleIcon,
  HashIcon,
  Loader,
  MessageSquareTextIcon,
  SendHorizonalIcon,
} from "lucide-react";
import { useParams } from "react-router";

import { SideBarItem } from "@/components/atoms/SideBarItem/SideBarItem";
import { WorkspacePanelSection } from "@/components/molecules/Workspace/WorkspacePanelSection";
import WorkspacePanelHeader from "@/components/molecules/Workspace/WorkspacePanelHeader";
import { useGetWorkspaceById } from "@/hooks/apis/workspaces/useGetWorkspaceById";
import { useCreateChannelModal } from "@/hooks/context/useCreateChannelModal";

export const WorkspacePanel = () => {
  const { workspaceId } = useParams();

  const { setOpenCreateChannelModal } = useCreateChannelModal();
  const { workspace, isPending, isSuccess } = useGetWorkspaceById(workspaceId);

  if (isPending) {
    return (
      <div
        role="status"
        className="flex h-full items-center justify-center text-white"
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
        className="flex h-full flex-col items-center justify-center gap-2 px-4 text-center text-sm text-white/80"
      >
        <AlertTriangleIcon className="size-6" aria-hidden="true" />
        <span>Unable to load this workspace.</span>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col bg-[#3f0e40]">
      <WorkspacePanelHeader workspace={workspace} />

      <div className="mt-3 flex flex-col gap-0.5 px-2">
        <SideBarItem
          label="Threads"
          icon={MessageSquareTextIcon}
          variant="active"
        />
        <SideBarItem
          label="Drafts & Sends"
          icon={SendHorizonalIcon}
          variant="default"
        />
      </div>

      <WorkspacePanelSection
        label="Channels"
        onIconClick={() => setOpenCreateChannelModal(true)}
      >
        {workspace?.channels?.map((channel) => (
          <SideBarItem
            key={channel._id}
            icon={HashIcon}
            label={channel.name}
            to={`/workspaces/${workspaceId}/channels/${channel._id}`}
          />
        ))}
      </WorkspacePanelSection>
    </div>
  );
};
