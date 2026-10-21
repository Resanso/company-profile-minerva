/** Route-level loading state. Text-free so it needs no locale. */
export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface" role="status" aria-busy="true">
      <span aria-hidden className="h-6 w-6 animate-spin border-2 border-line border-t-accent" />
    </div>
  );
}
