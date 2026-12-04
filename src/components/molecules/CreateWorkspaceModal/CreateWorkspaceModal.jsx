import { useState } from "react";
import { useNavigate } from "react-router";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast-manager";
import { useCreateWorkspace } from "@/hooks/apis/workspaces/useCreateWorkspace";
import { useCreateWorkspaceModal } from "@/hooks/context/useCreateWorkspaceModal";

export const CreateWorkspaceModal = () => {
  const navigate = useNavigate();
  const [workspaceName, setWorkspaceName] = useState("");
  const { openCreateWorkspaceModal, setOpenCreateWorkspaceModal } =
    useCreateWorkspaceModal();
  const { isPending, createWorkspaceMutation } = useCreateWorkspace();

  async function handleFormSubmit(event) {
    event.preventDefault();
    const name = workspaceName.trim();
    if (name.length < 3) return;

    try {
      const response = await createWorkspaceMutation({ name });
      const workspace = response?.data ?? response;
      if (!workspace?._id) {
        toast.add({
          title: "Workspace created, but could not be opened",
          description: "Return to home and select the new workspace.",
          type: "error",
        });
        return;
      }

      setWorkspaceName("");
      setOpenCreateWorkspaceModal(false);
      navigate(`/workspaces/${workspace._id}`);
    } catch {
      // The mutation hook reports creation errors with a toast.
    }
  }

  function handleOpenChange(open) {
    setOpenCreateWorkspaceModal(open);
    if (!open) setWorkspaceName("");
  }

  return (
    <Dialog open={openCreateWorkspaceModal} onOpenChange={handleOpenChange}>
      <DialogContent className="gap-6 p-6 sm:max-w-md">
        <DialogHeader className="space-y-2">
          <DialogTitle className="text-xl font-semibold tracking-tight">
            Create a workspace
          </DialogTitle>
          <DialogDescription>
            Bring your team together in a shared place to communicate and
            collaborate.
          </DialogDescription>
        </DialogHeader>

        <form className="space-y-5" onSubmit={handleFormSubmit}>
          <div className="space-y-2">
            <label htmlFor="workspace-name" className="text-sm font-medium">
              Workspace name
            </label>
            <Input
              id="workspace-name"
              autoFocus
              autoComplete="organization"
              required
              minLength={3}
              maxLength={100}
              placeholder="e.g. Product team"
              value={workspaceName}
              onChange={(event) => setWorkspaceName(event.target.value)}
              disabled={isPending}
              className="h-10"
            />
          </div>
          <Button
            type="submit"
            className="h-10 w-full bg-indigo-600 text-white hover:bg-indigo-700"
            disabled={isPending || workspaceName.trim().length < 3}
          >
            {isPending ? "Creating workspace..." : "Create workspace"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
