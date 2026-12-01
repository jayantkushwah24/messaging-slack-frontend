import { getWorkspacesRequest } from "@/api/workspaces";
import { useAuth } from "@/hooks/context/useAuth";
import { useQuery } from "@tanstack/react-query";

export const useFetchWorkspace = () => {
  const { auth } = useAuth();
  const {
    isSuccess,
    error,
    isFetching,
    data: workspaces,
  } = useQuery({
    queryKey: ["fetchWorkspace", auth.user?._id],
    queryFn: () => getWorkspacesRequest({ token: auth.token }),
    staleTime: 1000 * 30,
  });

  return {
    isSuccess,
    error,
    isFetching,
    workspaces,
  };
};
