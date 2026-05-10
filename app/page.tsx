export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "2rem", margin: 0 }}>Agent Studio Playground</h1>
      <p style={{ color: "#525252", marginTop: "0.5rem", maxWidth: 480 }}>
        This is the default scaffold a fresh Agent Studio task starts from.
        Edit <code>app/page.tsx</code> and the iframe will hot-reload.
      </p>
    </main>
  );
}
