import axiosConfig from "@/config/axiosConfig";

export const createWorkspaceRequest = async ({ name, description, token }) => {
  try {
    const response = await axiosConfig.post(
      "/workspaces",
      { name, description },
      {
        headers: {
          "x-access-token": `${token}`,
        },
      },
    );
    return response?.data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "An error occurred while creating the workspace.";
    throw new Error(message, { cause: error });
  }
};

export const getWorkspacesRequest = async ({ token }) => {
  try {
    const response = await axiosConfig.get("/workspaces", {
      headers: {
        "x-access-token": `${token}`,
      },
    });
    const workspaces = response?.data?.data;
    if (!Array.isArray(workspaces)) {
      throw new Error("The workspace response was not a list.");
    }
    return workspaces;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "An error occurred while fetching workspaces.";
    throw new Error(message, { cause: error });
  }
};

export const getWorkspaceDetailsRequest = async ({ workspaceId, token }) => {
  try {
    const response = await axiosConfig.get(`/workspaces/${workspaceId}`, {
      headers: {
        "x-access-token": `${token}`,
      },
    });
    return response?.data?.data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "An error occurred while fetching workspace details.";
    throw new Error(message, { cause: error });
  }
};

export const deleteWorkspaceRequest = async ({ workspaceId, token }) => {
  try {
    const response = await axiosConfig.delete(`/workspaces/${workspaceId}`, {
      headers: {
        "x-access-token": `${token}`,
      },
    });
    return response?.data?.data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "An error occurred while deleting workspace.";
    throw new Error(message, { cause: error });
  }
};

export const updateWorkspaceRequest = async ({ workspaceId, name, token }) => {
  try {
    const response = await axiosConfig.put(
      `/workspaces/${workspaceId}`,
      { name },
      {
        headers: {
          "x-access-token": `${token}`,
        },
      },
    );
    return response?.data?.data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "An error occurred while updating workspace.";
    throw new Error(message, { cause: error });
  }
};

export const addChannelToWorkspaceRequest = async ({
  workspaceId,
  channelName,
  token,
}) => {
  try {
    const response = await axiosConfig.put(
      `/workspaces/${workspaceId}/channels`,
      { channelName },
      {
        headers: {
          "x-access-token": token,
        },
      },
    );
    return response?.data?.data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      "An error occurred while adding channel to workspace.";
    throw new Error(message, { cause: error });
  }
};
