import { CheckCircle2, X } from "lucide-react";

export default function Toast({ message, onClose }) {
  if (!message) return null;
  return (
    <div className="fixed bottom-5 right-5 z-[100] flex max-w-sm items-center gap-3 rounded-2xl bg-slate-900 px-4 py-3 text-white shadow-2xl">
      <CheckCircle2 size={20} className="text-emerald-400" />
      <span className="text-sm font-medium">{message}</span>
      <button onClick={onClose} aria-label="Close notification"><X size={17}/></button>
    </div>
  );
}