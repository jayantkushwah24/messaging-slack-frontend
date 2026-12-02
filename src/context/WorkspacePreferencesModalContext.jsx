import { createContext, useState } from "react";

const WorkspacePreferencesModalContext = createContext();

export const WorkspacePreferencesModalContextProvider = ({ children }) => {
  const [openWorkspacePreferencesModal, setOpenWorkspacePreferencesModal] =
    useState(false);
  const [initialValue, setInitialValue] = useState("");
  const [workspaceId, setWorkspaceId] = useState(null);

  return (
    <WorkspacePreferencesModalContext.Provider
      value={{
        openWorkspacePreferencesModal,
        setOpenWorkspacePreferencesModal,
        initialValue,
        setInitialValue,
        workspaceId,
        setWorkspaceId,
      }}
    >
      {children}
    </WorkspacePreferencesModalContext.Provider>
  );
};

export default WorkspacePreferencesModalContext;
