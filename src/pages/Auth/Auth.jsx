import { MessageSquareText } from "lucide-react";

export const Auth = ({ children }) => {
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-linear-to-br from-slate-50 via-white to-indigo-50 px-4 py-10 sm:px-6">
      <div className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-indigo-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -right-20 size-80 rounded-full bg-sky-200/40 blur-3xl" />
      <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-8">
        <header className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/20">
            <MessageSquareText className="size-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-lg font-semibold tracking-tight text-slate-900">
              Workspace
            </p>
            <p className="text-xs text-slate-500">A better place to connect</p>
          </div>
        </header>
        {children}
      </div>
    </main>
  );
};
