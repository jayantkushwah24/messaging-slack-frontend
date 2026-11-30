import { useEffect } from "react";
import { useNavigate } from "react-router";

import { UserButton } from "@/components/atoms/UserButton/UserButton";
import { useFetchWorkspace } from "@/hooks/apis/workspaces/useFetchWorkspace";
import { useCreateWorkspaceModal } from "@/hooks/context/useCreateWorkspaceModal";

const EMPTY_WORKSPACES = [];

export const Home = () => {
  const { isFetching, workspaces = EMPTY_WORKSPACES, error } = useFetchWorkspace();

  const { setOpenCreateWorkspaceModal } = useCreateWorkspaceModal();

  const navigate = useNavigate();

  useEffect(() => {
    if (isFetching || error) return;

    if (workspaces.length === 0) {
      setOpenCreateWorkspaceModal(true);
    } else {
      navigate(`/workspaces/${workspaces[0]._id}`);
    }
  }, [isFetching, workspaces, error, navigate, setOpenCreateWorkspaceModal]);

  return (
    <main className="min-h-screen bg-slate-50 p-8 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <UserButton />
      <h1 className="text-2xl font-semibold">Home</h1>
      {isFetching && (
        <p className="mt-3 text-sm text-slate-500">Loading your workspaces...</p>
      )}
      {error && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {error.message || "Unable to load your workspaces."}
        </p>
      )}
    </main>
  );
};
