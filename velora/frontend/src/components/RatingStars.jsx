import { Star } from "lucide-react";

export default function RatingStars({ rating = 0, size = 14, showValue = true, count }) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center gap-0.5 rounded bg-green-600 px-1.5 py-0.5 text-white">
        <span className="text-xs font-semibold">{rating.toFixed(1)}</span>
        <Star size={size - 3} fill="white" strokeWidth={0} />
      </div>
      {showValue && count !== undefined && (
        <span className="text-xs text-midnight-300">({count})</span>
      )}
    </div>
  );
}
