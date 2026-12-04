import { addChannelToWorkspaceRequest } from "@/api/workspaces";
import { toast } from "@/components/ui/toast-manager";
import { useAuth } from "@/hooks/context/useAuth";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useAddChannelToWorkspace = () => {
  const { auth } = useAuth();
  const queryClient = useQueryClient();
  const {
    isPending,
    isSuccess,
    mutateAsync: addChannelToWorkspaceMutation,
    error,
  } = useMutation({
    mutationFn: ({ workspaceId, channelName }) =>
      addChannelToWorkspaceRequest({
        workspaceId,
        channelName,
        token: auth?.token,
      }),
    onSuccess: async (_data, { workspaceId }) => {
      await queryClient.invalidateQueries({
        queryKey: ["get-workspace-by-id", auth.user?._id, workspaceId],
      });
      toast.add({
        title: "Channel created",
        description: "Your channel is ready.",
        type: "success",
      });
    },
    onError: (error) => {
      toast.add({
        title: "Could not create channel",
        description: error.message,
        type: "error",
      });
    },
  });

  return {
    isPending,
    isSuccess,
    addChannelToWorkspaceMutation,
    error,
  };
};
