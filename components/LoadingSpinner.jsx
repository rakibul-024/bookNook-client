import { Loader2 } from "lucide-react";

export default function LoadingSpinner({ label = "Loading..." }) {
  return (
    <div
      className="flex min-h-[50vh] items-center justify-center gap-2 text-sm text-slate-500"
      role="status"
      aria-live="polite"
    >
      <Loader2 className="h-5 w-5 animate-spin text-[#047857]" />
      <span>{label}</span>
    </div>
  );
}
