import { Hash, MessageSquareText } from "lucide-react";
import { useParams } from "react-router";

import { useGetWorkspaceById } from "@/hooks/apis/workspaces/useGetWorkspaceById";

export const WorkspaceChannel = () => {
  const { workspaceId, channelId } = useParams();
  const { workspace, isPending, isSuccess } = useGetWorkspaceById(workspaceId);

  if (isPending) {
    return (
      <div className="flex h-full items-center justify-center">
        <p role="status" className="text-sm text-slate-500">
          Loading channel...
        </p>
      </div>
    );
  }

  if (!isSuccess) {
    return (
      <div className="flex h-full items-center justify-center p-6">
        <p role="alert" className="text-sm text-destructive">
          Unable to load this channel. Please try again.
        </p>
      </div>
    );
  }

  const channel = workspace?.channels?.find(
    (workspaceChannel) => workspaceChannel._id === channelId,
  );

  if (!channel) {
    return (
      <div className="flex h-full items-center justify-center p-6">
        <p role="alert" className="text-sm text-slate-500">
          This channel is not part of the selected workspace.
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col bg-white">
      <header className="flex min-h-16 items-center gap-3 border-b border-slate-200 px-6 sm:px-8">
        <span className="flex size-9 items-center justify-center rounded-lg bg-violet-50 text-violet-700">
          <Hash className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h1 className="truncate text-base font-semibold text-slate-900">
            {channel.name}
          </h1>
          <p className="text-xs text-slate-500">{workspace.name}</p>
        </div>
      </header>

      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700">
          <MessageSquareText className="size-7" aria-hidden="true" />
        </div>
        <h2 className="mt-5 text-lg font-semibold text-slate-900">
          Welcome to #{channel.name}
        </h2>
        <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
          This is the beginning of the #{channel.name} channel. Messages from
          your team will appear here.
        </p>
      </div>
    </div>
  );
};
