import { getWorkspaceDetailsRequest } from "@/api/workspaces";
import { useAuth } from "@/hooks/context/useAuth";
import { useQuery } from "@tanstack/react-query";

export const useGetWorkspaceById = (workspaceId) => {
  const { auth } = useAuth();
  const {
    data: workspace,
    isSuccess,
    isPending,
    error,
    isFetching,
  } = useQuery({
    queryKey: ["get-workspace-by-id", auth.user?._id, workspaceId],
    queryFn: () =>
      getWorkspaceDetailsRequest({ workspaceId, token: auth.token }),
    staleTime: 10 * 1000, 
  });

  return {
    workspace,
    isSuccess,
    isPending,
    error,
    isFetching,
  };
};
