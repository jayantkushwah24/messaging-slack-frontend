import { Route, Routes } from "react-router";
import { Auth } from "@/pages/Auth/Auth";
import { SigninContainer } from "@/components/organisms/Auth/SignInContainer";
import { SignupContainer } from "@/components/organisms/Auth/SignUpContainer";
import NotFound from "@/pages/Not found/NotFound";
import { ProtectedRoute } from "@/components/molecules/ProtectedRoute/ProtectedRoute";
import { WorkspaceLayout } from "@/pages/Workspace/Layout";
import { Home } from "@/pages/Home/Home";
import { WorkspaceHome } from "@/pages/Workspace/WorkspaceHome";
import { WorkspaceChannel } from "@/pages/Workspace/WorkspaceChannel";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route
        path="/auth/signin"
        element={
          <Auth>
            <SigninContainer />
          </Auth>
        }
      />
      <Route
        path="/auth/signup"
        element={
          <Auth>
            <SignupContainer />
          </Auth>
        }
      />
      <Route
        path="/home"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />
      <Route
        path="/workspaces/:workspaceId"
        element={
          <ProtectedRoute>
            <WorkspaceLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<WorkspaceHome />} />
        <Route path="channels/:channelId" element={<WorkspaceChannel />} />
      </Route>
      <Route path="/*" element={<NotFound />} />
    </Routes>
  );
};
