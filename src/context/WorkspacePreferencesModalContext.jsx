import { createContext, useState } from "react";

const WorkspacePreferencesModalContext = createContext();

export const WorkspacePreferencesModalContextProvider = ({ children }) => {
  const [openWorkspacePreferencesModal, setOpenWorkspacePreferencesModal] =
    useState(false);
  const [initialValue, setInitialValue] = useState("");

  return (
    <WorkspacePreferencesModalContext.Provider
      value={{
        openWorkspacePreferencesModal,
        setOpenWorkspacePreferencesModal,
        initialValue,
        setInitialValue,
      }}
    >
      {children}
    </WorkspacePreferencesModalContext.Provider>
  );
};

export default WorkspacePreferencesModalContext;
