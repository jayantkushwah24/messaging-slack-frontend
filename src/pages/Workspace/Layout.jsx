import { WorkspaceNavbar } from "@/components/organisms/Workspace/WorkspaceNavbar";
import WorkspacePanel from "@/components/organisms/Workspace/WorkspacePanel";
import { WorkspaceSidebar } from "@/components/organisms/Workspace/WorkspaceSidebar";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";

export const WorkspaceLayout = ({ children }) => {
  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <WorkspaceNavbar />
      <div className="flex min-h-0 flex-1">
        <WorkspaceSidebar />
        <ResizablePanelGroup
          orientation="horizontal"
          id="workspace-resize"
        >
          <ResizablePanel
            defaultSize="20"
            minSize="11"
            className="min-w-0 bg-[#3f0e40]"
          >
            <WorkspacePanel />
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel minSize="20" className="min-w-0 overflow-y-auto">
            <main className="min-h-full bg-background p-6 text-foreground">
              {children}
            </main>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
};
