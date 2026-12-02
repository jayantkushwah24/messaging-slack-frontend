import { updateWorkspaceRequest } from "@/api/workspaces";
import { useAuth } from "@/hooks/context/useAuth";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useUpdateWorkspace = (workspaceId) => {
  const { auth } = useAuth();
  const queryClient = useQueryClient();
  const {
    isSuccess,
    isPending,
    error,
    mutateAsync: updateWorkspaceMutation,
  } = useMutation({
    mutationFn: (name) =>
      updateWorkspaceRequest({ workspaceId, name, token: auth?.token }),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["fetchWorkspace", auth.user?._id],
        }),
        queryClient.invalidateQueries({
          queryKey: ["get-workspace-by-id", auth.user?._id, workspaceId],
        }),
      ]);
    },
  });

  return {
    isSuccess,
    isPending,
    error,
    updateWorkspaceMutation,
  };
};
