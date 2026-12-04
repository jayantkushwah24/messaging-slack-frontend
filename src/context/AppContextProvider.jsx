import CombineContext from "@/utils/CombineContext";
import { AuthContextProvider } from "./AuthContext";
import { CreateWorkspacesContextProvider } from "./CreateWorkspaceContext";
import { WorkspacePreferencesModalContextProvider } from "./WorkspacePreferencesModalContext";
import { CreateChannelModalContextProvider } from "./CreateChannelContext";
import { WorkspaceContextProvider } from "./WorkspaceContext";

export const AppContextProvider = CombineContext(
  AuthContextProvider,
  WorkspaceContextProvider,
  CreateWorkspacesContextProvider,
  WorkspacePreferencesModalContextProvider,
  CreateChannelModalContextProvider,
);
