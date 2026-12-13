import "@/styles/internal.css";

export function LoadingSkeleton() {
  return (
    <div
      className="system-screen"
      aria-busy="true"
      aria-label="Loading page content"
    >
      <div className="system-box">
        <p style={{ color: "var(--silk)", fontWeight: 600 }}>Loading…</p>
      </div>
    </div>
  );
}
