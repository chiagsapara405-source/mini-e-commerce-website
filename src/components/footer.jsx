import { Link } from "react-router";

function Footer() {
  return (
    <footer className="w-full  border-t border-gray-200 bg-gray-100 shadow-inner backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left: Logo & Copyright */}
        <div className="flex items-center gap-2 text-gray-600">
          <span className="font-bold text-lg tracking-tight" style={{ fontFamily: 'roboto, sans-serif' }}>
        Aura
          </span>
          <span className="text-sm text-gray-500">&copy; {new Date().getFullYear()} All rights reserved.</span>
        </div>
        {/* Center: Navigation links */}
        <nav className="flex gap-5 text-sm">
          <Link to="/" className="hover:text-gray-900 transition-colors duration-100">Home</Link>
          <Link to="/trendingCollection" className="hover:text-gray-900 transition-colors duration-100">Trending</Link>
          <Link to="/men" className="hover:text-gray-900 transition-colors duration-100">Men</Link>
          <Link to="/women" className="hover:text-gray-900 transition-colors duration-100">Women</Link>
        </nav>
        {/* Right: Socials (placeholder icons) */}
        <div className="flex items-center gap-3">
          <a
            href="https://twitter.com/"
            rel="noopener noreferrer"
            target="_blank"
            aria-label="Twitter"
            className="hover:text-blue-500 transition-colors text-gray-500"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19.633 7.997c.013.18.013.36.013.54 0 5.497-4.183 11.843-11.843 11.843-2.353 0-4.547-.69-6.39-1.876.33.038.658.051.999.051 1.952 0 3.748-.664 5.183-1.784-1.827-.034-3.37-1.24-3.901-2.896.258.051.514.09.789.09.381 0 .762-.051 1.116-.147-1.902-.382-3.338-2.061-3.338-4.082v-.051c.559.312 1.202.505 1.892.527a4.146 4.146 0 01-1.838-3.452c0-.762.204-1.479.559-2.097C6.107 8.269 10.02 10.2 14.363 10.437c-.064-.305-.102-.621-.102-.937 0-2.288 1.853-4.141 4.14-4.141 1.192 0 2.271.504 3.028 1.312a8.322 8.322 0 002.629-1.003c-.289.901-.899 1.649-1.697 2.124.797-.090 1.561-.308 2.269-.625a9.044 9.044 0 01-2.061 2.133z" />
            </svg>
          </a>
          <a
            href="https://instagram.com/"
            rel="noopener noreferrer"
            target="_blank"
            aria-label="Instagram"
            className="hover:text-pink-500 transition-colors text-gray-500"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm10 2c1.654 0 3 1.346 3 3v10c0 1.654-1.346 3-3 3H7c-1.654 0-3-1.346-3-3V7c0-1.654 1.346-3 3-3h10zm-5 3a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6zm5.5-1a1.5 1.5 0 100 3 1.5 1.5 0 000-3z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;