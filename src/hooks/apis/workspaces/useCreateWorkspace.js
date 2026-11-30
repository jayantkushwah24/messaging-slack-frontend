import { useAuth } from "@/hooks/context/useAuth";
import { createWorkspaceRequest } from "@/api/workspaces";
import { toast } from "@/components/ui/toast-manager";
import { useMutation } from "@tanstack/react-query";

export const useCreateWorkspace = () => {
  const { auth } = useAuth();
  const {
    isSuccess,
    error,
    isPending,
    mutateAsync: createWorkspaceMutation,
  } = useMutation({
    mutationFn: (workspaceData) =>
      createWorkspaceRequest({ ...workspaceData, token: auth.token }),
    onSuccess: () => {
      toast.add({
        title: "Workspace created",
        description: "Your workspace is ready.",
        type: "success",
      });
    },
    onError: (error) => {
      toast.add({
        title: "Could not create workspace",
        description: error.message,
        type: "error",
      });
    },
  });

  return {
    isSuccess,
    error,
    isPending,
    createWorkspaceMutation,
  };
};
