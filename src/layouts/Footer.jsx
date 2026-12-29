const Footer = () => {
  return (
    <footer className="w-full bg-[#0A101D] border-t border-slate-800/60 py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left: Logo / Brand */}
        <a
          href="#"
          className="font-mono text-lg font-medium tracking-tight text-white hover:opacity-90 transition-opacity"
        >
          <span className="text-[#22C55E]">&lt;</span>
          alamin
          <span className="text-[#22C55E]"> /&gt;</span>
        </a>

        {/* Center: Copyright */}
        <p className="text-sm text-slate-400 text-center">
          © 2026 Al-Amin. Built with React, Node.js &amp; lots of{" "}
          <span role="img" aria-label="coffee">
            ☕
          </span>
        </p>

        {/* Right: Links */}
        <div className="flex items-center gap-6 text-sm text-slate-400">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Twitter
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Resume
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
