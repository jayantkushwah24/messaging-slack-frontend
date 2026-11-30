import { WorkspaceSidebar } from "@/components/organisms/Workspace/WorkspaceSidebar";

export const WorkspaceLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen w-full bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <WorkspaceSidebar />
      <main className="min-w-0 flex-1 overflow-y-auto p-6 sm:p-8">
        {children}
      </main>
    </div>
  );
};
