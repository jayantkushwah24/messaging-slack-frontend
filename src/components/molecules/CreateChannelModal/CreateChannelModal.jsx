import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useCreateChannelModal } from "@/hooks/context/useCreateChannelModal";
import { useAddChannelToWorkspace } from "@/hooks/apis/workspaces/useAddChannelToWorkspace";
import { useCurrentWorkspace } from "@/hooks/apis/workspaces/useCurrentWorkspace";
import { LoaderCircle } from "lucide-react";
import { useState } from "react";

const CreateChannelModal = () => {
  const { openCreateChannelModal, setOpenCreateChannelModal } =
    useCreateChannelModal();
  const [channelName, setChannelName] = useState("");
  const { currentWorkspace } = useCurrentWorkspace();
  const { addChannelToWorkspaceMutation, isPending } =
    useAddChannelToWorkspace();

  function handleOpenChange(open) {
    setOpenCreateChannelModal(open);
    if (!open) setChannelName("");
  }

  async function handleFormSubmit(event) {
    event.preventDefault();
    const name = channelName.trim();
    if (!currentWorkspace?._id || name.length < 3) return;

    try {
      await addChannelToWorkspaceMutation({
        workspaceId: currentWorkspace._id,
        channelName: name,
      });
      setChannelName("");
      setOpenCreateChannelModal(false);
    } catch {
      // The mutation hook reports creation errors with a toast.
    }
  }

  return (
    <Dialog open={openCreateChannelModal} onOpenChange={handleOpenChange}>
      <DialogContent className="gap-6 p-6 sm:max-w-md">
        <DialogHeader className="space-y-2">
          <DialogTitle className="text-xl font-semibold tracking-tight">
            Create a channel
          </DialogTitle>
          <DialogDescription>
            Channels keep conversations organized around a shared topic.
          </DialogDescription>
        </DialogHeader>

        <form className="space-y-5" onSubmit={handleFormSubmit}>
          <div className="space-y-2">
            <label htmlFor="channel-name" className="text-sm font-medium">
              Channel name
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-muted-foreground">
                #
              </span>
              <Input
                id="channel-name"
                autoFocus
                autoComplete="off"
                value={channelName}
                onChange={(event) => setChannelName(event.target.value)}
                minLength={3}
                maxLength={80}
                placeholder="team-announcements"
                required
                disabled={isPending || !currentWorkspace?._id}
                className="h-10 pl-8"
              />
            </div>
            {!currentWorkspace?._id && (
              <p role="alert" className="text-sm text-destructive">
                Select a workspace before creating a channel.
              </p>
            )}
          </div>
          <Button
            type="submit"
            className="h-10 w-full bg-indigo-600 text-white hover:bg-indigo-700"
            disabled={
              isPending || !currentWorkspace?._id || channelName.trim().length < 3
            }
          >
            {isPending && <LoaderCircle className="size-4 animate-spin" />}
            {isPending ? "Creating channel..." : "Create channel"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateChannelModal;
