import { deleteWorkspaceRequest } from "@/api/workspaces";
import { useAuth } from "@/hooks/context/useAuth";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useDeleteWorkspace = (workspaceId) => {
  const { auth } = useAuth();
  const queryClient = useQueryClient();
  const {
    isSuccess,
    isPending,
    error,
    mutateAsync: deleteWorkspaceMutation,
  } = useMutation({
    mutationFn: () =>
      deleteWorkspaceRequest({ workspaceId, token: auth.token }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["fetchWorkspace", auth.user?._id],
      });
      queryClient.removeQueries({
        queryKey: ["get-workspace-by-id", auth.user?._id, workspaceId],
      });
    },
  });

  return {
    isSuccess,
    isPending,
    error,
    deleteWorkspaceMutation,
  };
};
