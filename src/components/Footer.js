export default function Footer() {
  return (
    <footer
      style={{
        textAlign: "center",
        padding: "1rem",
        background: "#111",
        color: "#fff",
        marginTop: "2rem",
      }}
    >
      <p>© {new Date().getFullYear()} My Blog. All rights reserved.</p>
    </footer>
  );
}
