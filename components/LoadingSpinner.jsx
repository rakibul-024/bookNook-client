import { Loader2 } from "lucide-react";

export default function LoadingSpinner({ label = "Loading..." }) {
  return (
    <div
      className="flex min-h-[50vh] items-center justify-center gap-2 text-sm text-slate-500 dark:text-slate-400"
      role="status"
      aria-live="polite"
    >
      <Loader2 className="h-5 w-5 animate-spin text-[#047857] dark:text-[#34D399]" />
      <span>{label}</span>
    </div>
  );
}
