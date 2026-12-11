export default function DemoBanner() {
  return (
    <p
      role="status"
      className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-mist px-3.5 py-1.5 text-xs font-medium text-muted"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
      Demo data: Supabase not connected
    </p>
  );
}
