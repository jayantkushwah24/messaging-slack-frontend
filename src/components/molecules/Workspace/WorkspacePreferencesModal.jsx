import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import useWorkspacePreferencesModal from "@/hooks/context/useWorkspacePreferencesModal";
import { TrashIcon } from "lucide-react";

const WorkspacePreferencesModal = () => {
  const {
    initialValue,
    openWorkspacePreferencesModal,
    setOpenWorkspacePreferencesModal,
  } = useWorkspacePreferencesModal();
  return (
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
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-sm font-medium">Workspace name</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Change how this workspace appears to members.
              </p>
            </div>
            <span className="shrink-0 text-sm font-medium text-primary">
              Edit
            </span>
          </div>
        </div>
        <Button
          variant="destructive"
          className="w-full justify-start gap-2"
        >
          <TrashIcon className="size-4" />
          <span>Delete workspace</span>
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default WorkspacePreferencesModal;
