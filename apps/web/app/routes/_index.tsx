import { Link } from "@remix-run/react";

export default function Index() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center p-4">
      <div className="text-center space-y-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100">
            Welcome to Workspace
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            A modern monorepo with Remix, Tailwind CSS, and Shadcn/ui
          </p>
        </div>
        
        <div className="flex gap-4 justify-center">
          <Link
            to="/workspace"
            className="inline-flex items-center justify-center rounded-md bg-slate-900 px-6 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
          >
            Go to Workspace
          </Link>
        </div>
      </div>
    </div>
  );
}