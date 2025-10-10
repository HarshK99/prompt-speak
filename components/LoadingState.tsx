// components/LoadingState.tsx
export function LoadingState() {
  return (
    <div className="text-center p-8">
      <div className="animate-pulse inline-block rounded-lg bg-muted px-6 py-4">Generating framework…</div>
    </div>
  );
}
