export default function Loader({ full = false }) {
  return (
    <div className={`flex items-center justify-center ${full ? "min-h-[60vh]" : "py-10"}`}>
      <div className="relative h-12 w-12">
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-midnight-100 border-t-coral" />
      </div>
    </div>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="card-surface overflow-hidden">
      <div className="shimmer-skeleton aspect-square w-full" />
      <div className="space-y-2 p-4">
        <div className="shimmer-skeleton h-3 w-1/3 rounded" />
        <div className="shimmer-skeleton h-4 w-full rounded" />
        <div className="shimmer-skeleton h-4 w-2/3 rounded" />
        <div className="shimmer-skeleton h-5 w-1/2 rounded" />
      </div>
    </div>
  );
}
