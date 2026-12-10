
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">

      {/* Main Footer */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">

        {/* Company Information */}
        <div>
          <Link to="/" className="text-3xl font-extrabold text-white">
            Shop<span className="text-blue-500">Sphere</span>
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-7 text-slate-400">
            Your one-stop destination for quality products at the best prices.
            Shop smarter, live better with ShopSphere.
          </p>

          <div className="mt-6 flex gap-3">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-white transition hover:bg-blue-600"
            >
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13.5 21v-8.25h2.77l.41-3.22h-3.18V7.48c0-.93.26-1.57 1.6-1.57h1.71V3.03c-.3-.04-1.31-.13-2.49-.13-2.46 0-4.15 1.5-4.15 4.26v2.37H7.4v3.22h2.77V21h3.33z" />
              </svg>
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-white transition hover:bg-pink-600"
            >
              <svg className="h-5 w-5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-white transition hover:bg-blue-600"
            >
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-6 text-lg font-bold text-white">
            Quick Links
          </h3>

          <ul className="space-y-4 text-sm">
            <li>
              <Link to="/" className="transition hover:text-blue-400">
                Home
              </Link>
            </li>

            <li>
              <Link to="/products" className="transition hover:text-blue-400">
                All Products
              </Link>
            </li>

            <li>
              <Link to="/wishlist" className="transition hover:text-blue-400">
                My Wishlist
              </Link>
            </li>

            <li>
              <Link to="/cart" className="transition hover:text-blue-400">
                Shopping Cart
              </Link>
            </li>

            <li>
              <Link to="/order-history" className="transition hover:text-blue-400">
                My Orders
              </Link>
            </li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h3 className="mb-6 text-lg font-bold text-white">
            Customer Support
          </h3>

          <ul className="space-y-4 text-sm">
            <li>
              <a href="mailto:support@shopsphere.com" className="transition hover:text-blue-400">
                Contact Us
              </a>
            </li>

            <li>
              <a href="mailto:support@shopsphere.com" className="transition hover:text-blue-400">
                Help Center
              </a>
            </li>

            <li>
              <Link to="/order-history" className="transition hover:text-blue-400">
                Track Your Order
              </Link>
            </li>

            <li>
              <a href="mailto:support@shopsphere.com" className="transition hover:text-blue-400">
                Returns & Refunds
              </a>
            </li>

            <li>
              <a href="mailto:support@shopsphere.com" className="transition hover:text-blue-400">
                FAQs
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="mb-6 text-lg font-bold text-white">
            Get In Touch
          </h3>

          <ul className="space-y-4 text-sm">
            <li>
              <span className="font-semibold text-white">Email:</span>
              <br />
              support@shopsphere.com
            </li>

            <li>
              <span className="font-semibold text-white">Phone:</span>
              <br />
              +91 98765 43210
            </li>

            <li>
              <span className="font-semibold text-white">Address:</span>
              <br />
              India
            </li>
          </ul>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 py-8 md:flex-row">

          <div>
            <h3 className="text-lg font-bold text-white">
              Subscribe to Our Newsletter
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Get updates about new products and exclusive offers.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Newsletter UI completed!");
            }}
            className="flex w-full max-w-md flex-col gap-2 sm:flex-row"
          >
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
            />

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Subscribe
            </button>
          </form>

        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-center text-sm text-slate-400 sm:flex-row">

          <p>
            © {new Date().getFullYear()} ShopSphere. All rights reserved.
          </p>

          <div className="flex gap-5">
            <a href="mailto:support@shopsphere.com" className="hover:text-white">
              Privacy Policy
            </a>

            <a href="mailto:support@shopsphere.com" className="hover:text-white">
              Terms & Conditions
            </a>
          </div>

        </div>
      </div>

    </footer>
  );
}

export default Footer;
