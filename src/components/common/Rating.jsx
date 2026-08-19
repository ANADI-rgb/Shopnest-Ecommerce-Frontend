import { Star } from "lucide-react";

export default function Rating({ value, reviews }) {
  return (
    <div className="flex items-center gap-1.5 text-sm">
      <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-1 font-semibold text-amber-700">
        {value} <Star size={13} fill="currentColor" />
      </span>
      {reviews !== undefined && <span className="text-slate-500">({reviews} reviews)</span>}
    </div>
  );
}