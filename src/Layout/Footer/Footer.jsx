
import { Link } from "react-router-dom";

const exploreLinks = [
  { name: "Home", path: "/" },
  { name: "Technology", path: "/tech" },
  { name: "AI", path: "/ai" },
  { name: "Startups", path: "/startups" },
  { name: "Gadgets", path: "/gadgets" },
];

const categoryLinks = [
  { name: "India News", path: "/india" },
  { name: "Technology", path: "/tech" },
  { name: "Startups", path: "/startups" },
  { name: "Newsletter", path: "/newsletter" },
];

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link to="/" className="text-2xl font-extrabold text-gray-900">
              The<span className="text-blue-600">Dailybyte.</span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-gray-500">
              Your daily source for the latest news, technology and stories
              from around the world.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-gray-900">
              Explore
            </h3>

            <ul className="space-y-3">
              {exploreLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-sm text-gray-500 transition hover:text-blue-600"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-gray-900">
              Categories
            </h3>

            <ul className="space-y-3">
              {categoryLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-sm text-gray-500 transition hover:text-blue-600"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-gray-900">
              Stay Updated
            </h3>

            <p className="mb-5 text-sm leading-6 text-gray-500">
              Stay informed with the latest stories and updates.
            </p>

            <Link
              to="/newsletter"
              className="inline-block rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Explore Newsletter →
            </Link>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-6 sm:flex-row">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} The Dailybyte. All rights reserved.
          </p>

          <Link to="/" className="text-sm text-gray-500 hover:text-blue-600">
            Back to Home ↑
          </Link>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
