import Link from "next/link";
import { ReserveButton } from "./ReserveButton";

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand" aria-label="Scanleaf home">
          <span className="brand-mark" aria-hidden="true">
            M
          </span>
          Scanleaf
        </Link>
        <nav className="header-nav" aria-label="Main">
          <div className="header-links">
            <Link href="/#example">Example</Link>
            <Link href="/#pricing">Price</Link>
            <Link href="/#faq">FAQ</Link>
          </div>
          <ReserveButton small />
        </nav>
      </div>
    </header>
  );
}
