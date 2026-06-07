export function Footer() {
  return (
    <footer id="footer">
      <div>
        &copy; {new Date().getFullYear()} Liu的小屋 · 即使再小的帆也能远航
      </div>
      <div style={{ marginTop: "0.3rem", fontSize: "0.75rem" }}>
        Powered by Next.js
      </div>
    </footer>
  );
}
