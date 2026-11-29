import { useAuth } from "@/hooks/context/useAuth";
import { signInRequest } from "@/api/auth";
import { toast } from "@/components/ui/toast-manager";
import { useMutation } from "@tanstack/react-query";

export const useSignin = () => {
  const { setAuth } = useAuth();
  const {
    isSuccess,
    isPending,
    error,
    mutateAsync: signinMutation,
  } = useMutation({
    mutationFn: signInRequest,
    onSuccess: (response) => {
      localStorage.setItem("user", JSON.stringify(response.data));
      localStorage.setItem("token", response.data.token);
      setAuth({
        user: response.data,
        token: response.data.token,
        isLoading: false,
      });
      toast.add({
        title: "Successfully Signed In",
        description: "You have been signed in successfully.",
        type: "success",
      });
    },
    onError: (error) => {
      toast.add({
        title: "Signin Failed",
        description:
          error?.response?.data?.message ||
          error?.message ||
          "An error occurred during signin.",
        type: "error",
      });
    },
  });

  return {
    isSuccess,
    isPending,
    error,
    signinMutation,
  };
};
