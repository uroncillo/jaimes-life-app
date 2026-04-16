import Link from "next/link";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div
          style={{
            background: "white",
            borderRadius: "20px",
            padding: "24px",
            marginBottom: "20px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
          }}
        >
          <h1 style={{ margin: 0 }}>Jaime&apos;s LIFE</h1>
          <p style={{ marginTop: "8px", color: "#64748b" }}>Your personal operating system</p>
        </div>

        <nav
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            background: "white",
            padding: "16px",
            borderRadius: "16px",
            marginBottom: "20px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
          }}
        >
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/daily">Daily</Link>
          <Link href="/body">Body</Link>
          <Link href="/relationships">Relationships</Link>
          <Link href="/family">Family</Link>
          <Link href="/work">Work</Link>
          <Link href="/money">Money</Link>
          <Link href="/vision">Vision</Link>
        </nav>

        <div
          style={{
            background: "white",
            borderRadius: "20px",
            padding: "24px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}