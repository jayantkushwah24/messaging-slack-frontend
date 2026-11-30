import { createContext, useState } from "react";

const CreateWorkspacesContext = createContext();

export const CreateWorkspacesContextProvider = ({ children }) => {
  const [openCreateWorkspaceModal, setOpenCreateWorkspaceModal] =
    useState(false);
  
  return (
    <CreateWorkspacesContext.Provider
      value={{ openCreateWorkspaceModal, setOpenCreateWorkspaceModal }}
    >
      {children}
    </CreateWorkspacesContext.Provider>
  );
};

export default CreateWorkspacesContext;
