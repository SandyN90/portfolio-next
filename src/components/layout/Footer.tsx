import Link from 'next/link';

/** Unobtrusive desktop footer bar positioned clear of the mobile bottom dock. */
const Footer = () => {
  return (
    <footer className="pointer-events-none fixed bottom-4 left-6 z-20 hidden xl:flex items-center gap-4 text-xs text-white/75">
      <span className="font-mono">
        © {new Date().getFullYear()} esportfolio
      </span>
      <Link
        href="/contact"
        className="pointer-events-auto transition-colors hover:text-accent"
      >
        Contact
      </Link>
    </footer>
  );
};

export default Footer;
