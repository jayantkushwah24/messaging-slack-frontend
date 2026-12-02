import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "@/components/ui/toast-manager";
import { Input } from "@/components/ui/input";
import { useDeleteWorkspace } from "@/hooks/apis/workspaces/useDeleteWorkspace";
import { useUpdateWorkspace } from "@/hooks/apis/workspaces/useUpdateWorkspace";
import useWorkspacePreferencesModal from "@/hooks/context/useWorkspacePreferencesModal";
import useConfirm from "@/hooks/useConfirm";
import { LoaderCircle, SaveIcon, TrashIcon } from "lucide-react";
import { useNavigate } from "react-router";
import { useState } from "react";

const WorkspacePreferencesModal = () => {
  const navigate = useNavigate();
  const [isEditingName, setIsEditingName] = useState(false);
  const [workspaceName, setWorkspaceName] = useState("");
  const [nameError, setNameError] = useState("");
  const {
    initialValue,
    openWorkspacePreferencesModal,
    setOpenWorkspacePreferencesModal,
    workspaceId,
    setInitialValue,
  } = useWorkspacePreferencesModal();

  const { confirm, ConfirmationDialog } = useConfirm({
    title: "Delete workspace?",
    description: `This will permanently delete ${
      initialValue || "this workspace"
    } and its data. This action cannot be undone.`,
    confirmText: "Delete workspace",
    confirmVariant: "destructive",
  });

  const { deleteWorkspaceMutation, isPending } =
    useDeleteWorkspace(workspaceId);
  const {
    updateWorkspaceMutation,
    isPending: isUpdatingWorkspace,
  } = useUpdateWorkspace(workspaceId);

  const handleDeleteWorkspace = async () => {
    const confirmed = await confirm();
    if (!confirmed) return;

    try {
      await deleteWorkspaceMutation();
      setOpenWorkspacePreferencesModal(false);
      toast.add({
        title: "Workspace deleted successfully",
        description: `${initialValue || "Workspace"} has been deleted.`,
        type: "success",
      });
      navigate("/home");
    } catch (error) {
      toast.add({
        title: "Could not delete workspace",
        type: "error",
        description: error?.message || "Please try again.",
      });
    }
  };

  const handleUpdateWorkspaceName = async (event) => {
    event.preventDefault();

    const name = workspaceName.trim();
    if (name.length < 3) {
      setNameError("Workspace name must be at least 3 characters.");
      return;
    }

    setNameError("");
    try {
      const updatedWorkspace = await updateWorkspaceMutation(name);
      setInitialValue(updatedWorkspace?.name || name);
      setIsEditingName(false);
      toast.add({
        title: "Workspace updated",
        description: "The workspace name has been saved.",
        type: "success",
      });
    } catch (error) {
      toast.add({
        title: "Could not update workspace",
        description: error?.message || "Please try again.",
        type: "error",
      });
    }
  };

  const handleStartEditingName = () => {
    setWorkspaceName(initialValue || "");
    setNameError("");
    setIsEditingName(true);
  };

  const handleCancelEditingName = () => {
    setIsEditingName(false);
    setNameError("");
  };

  return (
    <>
      <Dialog
        open={openWorkspacePreferencesModal}
        onOpenChange={setOpenWorkspacePreferencesModal}
      >
        <DialogContent className="gap-5 p-6 sm:max-w-md">
          <DialogHeader className="border-b border-border pb-4">
            <DialogTitle className="text-xl font-semibold tracking-tight">
              {initialValue || "Workspace preferences"}
            </DialogTitle>
          </DialogHeader>
          <div className="rounded-lg border border-border bg-muted/30 p-4">
            {isEditingName ? (
              <form
                className="space-y-3"
                onSubmit={handleUpdateWorkspaceName}
              >
                <div className="space-y-2">
                  <label
                    htmlFor="workspace-name-edit"
                    className="text-sm font-medium"
                  >
                    Workspace name
                  </label>
                  <Input
                    id="workspace-name-edit"
                    autoFocus
                    required
                    minLength={3}
                    maxLength={100}
                    value={workspaceName}
                    onChange={(event) => {
                      setWorkspaceName(event.target.value);
                      setNameError("");
                    }}
                    disabled={isUpdatingWorkspace}
                    aria-invalid={Boolean(nameError)}
                  />
                  {nameError && (
                    <p role="alert" className="text-sm text-destructive">
                      {nameError}
                    </p>
                  )}
                </div>
                <div className="flex justify-end gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleCancelEditingName}
                    disabled={isUpdatingWorkspace}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    size="sm"
                    disabled={
                      !workspaceId ||
                      isUpdatingWorkspace ||
                      workspaceName.trim().length < 3 ||
                      workspaceName.trim() === initialValue
                    }
                  >
                    {isUpdatingWorkspace ? (
                      <LoaderCircle className="size-4 animate-spin" />
                    ) : (
                      <SaveIcon className="size-4" />
                    )}
                    Save
                  </Button>
                </div>
              </form>
            ) : (
              <div className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-medium">
                    Workspace name: {initialValue}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Change how this workspace appears to members.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="link"
                  size="sm"
                  className="shrink-0"
                  onClick={handleStartEditingName}
                >
                  Edit
                </Button>
              </div>
            )}
          </div>
          <Button
            onClick={handleDeleteWorkspace}
            disabled={!workspaceId || isPending}
            variant="destructive"
            className="w-full justify-start gap-2"
          >
            {isPending ? (
              <LoaderCircle className="size-4 animate-spin" />
            ) : (
              <TrashIcon className="size-4" />
            )}
            <span>
              {isPending ? "Deleting workspace..." : "Delete workspace"}
            </span>
          </Button>
        </DialogContent>
      </Dialog>
      {ConfirmationDialog}
    </>
  );
};

export default WorkspacePreferencesModal;
