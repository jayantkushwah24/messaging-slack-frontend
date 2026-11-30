import { useCreateWorkspace } from "@/hooks/apis/workspaces/useCreateWorkspace";
import { useCreateWorkspaceModal } from "@/hooks/context/useCreateWorkspaceModal";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router";
import { useState } from "react";

export const CreateWorkspaceModal = () => {
  const { openCreateWorkspaceModal, setOpenCreateWorkspaceModal } =
    useCreateWorkspaceModal();
  const { isPending, createWorkspaceMutation } = useCreateWorkspace();
  const navigate = useNavigate();
  const [workspaceName, setWorkspaceName] = useState("");

  async function handleFormSubmit(e) {
    e.preventDefault();

    const name = workspaceName.trim();
    if (!name) return;

    try {
      const { data } = await createWorkspaceMutation({ name });
      navigate(`/workspaces/${data._id}`);
      setOpenCreateWorkspaceModal(false);
      setWorkspaceName("");
    } catch {
      // The mutation hook displays the error toast.
    }
  }

  return (
    <Dialog
      open={openCreateWorkspaceModal}
      onOpenChange={setOpenCreateWorkspaceModal}
    >
      <DialogContent className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            Create a workspace
          </DialogTitle>
        </DialogHeader>

        <form className="mt-4 space-y-4" onSubmit={handleFormSubmit}>
          <div className="space-y-2">
            <label
              htmlFor="workspace-name"
              className="text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Workspace name
            </label>
            <Input
              id="workspace-name"
              required
              placeholder="e.g. Product team"
              minLength={3}
              maxLength={100}
              value={workspaceName}
              onChange={(e) => setWorkspaceName(e.target.value)}
              disabled={isPending}
              className="h-11 rounded-lg"
            />
          </div>
          <button
            type="submit"
            disabled={isPending || workspaceName.trim().length < 3}
            className="inline-flex h-10 w-full items-center justify-center rounded-lg bg-indigo-600 px-4 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? "Creating workspace..." : "Create workspace"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
