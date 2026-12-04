import { Hash, MessageSquareText, UsersRound } from "lucide-react";
import { useParams } from "react-router";

import { useGetWorkspaceById } from "@/hooks/apis/workspaces/useGetWorkspaceById";

export const WorkspaceHome = () => {
  const { workspaceId } = useParams();
  const { workspace, isPending, isSuccess } = useGetWorkspaceById(workspaceId);

  if (isPending) {
    return (
      <div className="flex h-full items-center justify-center">
        <p role="status" className="text-sm text-slate-500">
          Loading your workspace...
        </p>
      </div>
    );
  }

  if (!isSuccess) {
    return (
      <div className="flex h-full items-center justify-center p-6">
        <p role="alert" className="text-sm text-destructive">
          Unable to load this workspace. Please try again.
        </p>
      </div>
    );
  }

  const channelCount = workspace?.channels?.length ?? 0;
  const memberCount = workspace?.members?.length ?? 0;

  return (
    <div className="mx-auto flex min-h-full w-full max-w-5xl flex-col px-6 py-10 sm:px-10 lg:py-14">
      <div className="mb-10 flex size-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700 ring-1 ring-indigo-200/70">
        <MessageSquareText className="size-7" aria-hidden="true" />
      </div>
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-indigo-700">
        Your workspace
      </p>
      <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
        Welcome to {workspace.name}
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
        This is your team’s home base. Choose a channel to catch up, or create
        one to start a conversation around a new topic.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-950/[0.03]">
          <span className="flex size-11 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
            <Hash className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-2xl font-semibold text-slate-900">
              {channelCount}
            </p>
            <p className="text-sm text-slate-500">
              {channelCount === 1 ? "channel" : "channels"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-950/[0.03]">
          <span className="flex size-11 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
            <UsersRound className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-2xl font-semibold text-slate-900">
              {memberCount}
            </p>
            <p className="text-sm text-slate-500">
              {memberCount === 1 ? "member" : "members"}
            </p>
          </div>
        </div>
      </div>

      <section className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-white/70 px-6 py-8 text-center sm:px-10">
        <div className="mx-auto flex size-11 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
          <MessageSquareText className="size-5" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-base font-semibold text-slate-900">
          Start with a channel
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
          Channels give your team a dedicated place for projects, updates, and
          everyday conversations.
        </p>
      </section>
    </div>
  );
};
