import CombineContext from "@/utils/CombineContext";
import { AuthContextProvider } from "./AuthContext";
import { CreateWorkspacesContextProvider } from "./CreateWorkspaceContext";

export const AppContextProvider = CombineContext(
  AuthContextProvider,
  CreateWorkspacesContextProvider,
);
