export default function Footer() {
  return (
    <footer className="footer">
      <div className="footerInner">
        <span>© {new Date().getFullYear()} CodeArena</span>
        <span className="muted"> by Andrei Nicasov</span>
      </div>
    </footer>
  );
}
