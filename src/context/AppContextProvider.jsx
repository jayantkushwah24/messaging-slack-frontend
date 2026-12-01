import CombineContext from "@/utils/CombineContext";
import { AuthContextProvider } from "./AuthContext";
import { CreateWorkspacesContextProvider } from "./CreateWorkspaceContext";
import { WorkspacePreferencesModalContextProvider } from "./WorkspacePreferencesModalContext";

export const AppContextProvider = CombineContext(
  AuthContextProvider,
  CreateWorkspacesContextProvider,
  WorkspacePreferencesModalContextProvider,
);
