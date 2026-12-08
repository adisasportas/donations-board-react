export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-top bg-light py-3 mt-auto">
      <div className="container d-flex flex-wrap justify-content-between align-items-center gap-2 small text-muted">
        <span>&copy; {year} Adi Sasportas & Gal Katzav. All rights reserved.</span>
        <span className="d-flex gap-3">
          <a
            href="https://www.linkedin.com/in/adi-sasportas-969224427"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a href="https://github.com/adisasportas" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </span>
      </div>
    </footer>
  );
}
