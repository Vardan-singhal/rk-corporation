import { useState, useEffect, useRef } from "react";
import {
  Menu,
  Search,
  X,
  User,
  Mail,
  MessageSquare,
  Wrench,
  HardDrive,
  Box,
  Cpu,
  Feather,
  Archive,
  Layers,
  Phone,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Link } from "react-router-dom";
import { getNavbar } from "../services/navbarService";

// === ICON MAPPING (same keyword logic as the original hardcoded navbar) ===
const getIconForProduct = (name = "") => {
  const lower = name.toLowerCase();
  if (
    lower.includes("stone") ||
    lower.includes("marble") ||
    lower.includes("granite") ||
    lower.includes("pillar")
  )
    return HardDrive;
  if (
    lower.includes("wood") ||
    lower.includes("furniture") ||
    lower.includes("door")
  )
    return Feather;
  if (
    lower.includes("engrav") ||
    lower.includes("carv") ||
    lower.includes("3d")
  )
    return Wrench;
  if (
    lower.includes("cnc") ||
    lower.includes("atc") ||
    lower.includes("rotary") ||
    lower.includes("spindle") ||
    lower.includes("head")
  )
    return Cpu;
  if (
    lower.includes("laser") ||
    lower.includes("plasma") ||
    lower.includes("metal")
  )
    return Archive;
  if (
    lower.includes("mini") ||
    lower.includes("acrylic") ||
    lower.includes("leather") ||
    lower.includes("glass")
  )
    return Layers;
  return Box;
};

// Splits the (variable-length, admin-controlled) category list into up to
// `columnCount` roughly-even columns for the desktop mega menu.
const chunkIntoColumns = (items, columnCount) => {
  const columns = Array.from({ length: columnCount }, () => []);
  items.forEach((item, i) => {
    columns[i % columnCount].push(item);
  });
  return columns.filter((col) => col.length > 0);
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [productDropdown, setProductDropdown] = useState(false);
  const [mobileProductOpen, setMobileProductOpen] = useState(false);

  // === SEARCH STATE ===
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const searchRef = useRef(null);

  // === HEADER HEIGHT (so the mega menu can sit exactly below the header,
  // regardless of screen width — this replaces the old vw/translate hack
  // that was miscalculating its own position and spilling off-screen) ===
  const headerRef = useRef(null);
  const [headerHeight, setHeaderHeight] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (headerRef.current) setHeaderHeight(headerRef.current.offsetHeight);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // === LIVE NAV DATA (admin-managed categories + products) ===
  const [mainCategories, setMainCategories] = useState([]);
  const [loadingNav, setLoadingNav] = useState(true);

  useEffect(() => {
    const fetchNavbar = async () => {
      try {
        const data = await getNavbar();
        // Attach the icon component once here, so nothing downstream
        // has to re-derive it from the name repeatedly.
        const withIcons = (data || []).map((cat) => ({
          ...cat,
          products: cat.products.map((p) => ({ ...p, icon: getIconForProduct(p.name) })),
        }));
        setMainCategories(withIcons);
      } catch (err) {
        console.error("Failed to load navbar:", err);
      } finally {
        setLoadingNav(false);
      }
    };
    fetchNavbar();
  }, []);

  // === ALL PRODUCTS (flattened across every visible category) ===
  const allProducts = mainCategories.flatMap((cat) => cat.products);

  // Desktop mega-menu columns
  const menuColumns = chunkIntoColumns(mainCategories, 4);

  // === SEARCH LOGIC ===
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSuggestions([]);
      return;
    }
    const lower = searchQuery.toLowerCase();
    const filtered = allProducts
      .filter((p) => p.name.toLowerCase().includes(lower))
      .slice(0, 8);
    setSuggestions(filtered);
  }, [searchQuery, mainCategories]);

  useEffect(() => {
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSuggestions([]);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && suggestions.length > 0) {
      window.location.href = suggestions[0].link;
    }
  };

  const SuggestionItem = ({ p }) => {
    const Icon = p.icon;
    return (
      <Link
        to={p.link}
        onClick={() => {
          setSearchQuery("");
          setSuggestions([]);
        }}
        className="flex items-center gap-2 px-2 py-1 text-sm text-gray-700 hover:bg-blue-50 rounded min-w-0"
      >
        <Icon size={14} className="text-red-500 shrink-0" />
        <span className="font-normal break-words">{p.name}</span>
      </Link>
    );
  };

  return (
    <header ref={headerRef} className="w-full bg-white overflow-x-hidden relative">
      {/* Top Section */}
      <div className="container mx-auto flex items-center justify-between py-0 px-4 md:px-24">
        <div className="flex items-center gap-2">
          <Link to="/">
            <img
              className="h-20 w-40"
              src="/assets/image/Logo_1.png"
              alt="Logo"
            />
          </Link>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-8 text-[13px] text-gray-500 font-bold relative">
          <Link to="/" className="text-[#DD1921]">
            HOME
          </Link>
          <Link to="/about" className="hover:text-[#DD1921]">
            ABOUT US
          </Link>

          {/* OUR PRODUCTS Dropdown */}
          <div
            className="relative pb-6 -mb-6"
            onMouseEnter={() => setProductDropdown(true)}
            onMouseLeave={() => setProductDropdown(false)}
          >
            <Link
              to="/productmain"
              className="hover:text-[#DD1921] flex items-center gap-1"
            >
              OUR PRODUCTS
            </Link>

            {productDropdown && (
              // Fixed + centered against the real viewport (not the link's own
              // position), so it can never drift off-screen regardless of
              // screen width, scrollbar, or where this link sits in the row.
              <div
                className="fixed left-1/2 -translate-x-1/2 z-50 w-[95vw] max-w-[1600px]"
                style={{
        top: headerHeight - 55,
    }}
              >
                <div
                  className="bg-white shadow-lg rounded-md border border-gray-100 p-5 max-h-[80vh] overflow-y-auto"
                  style={{
                    backgroundImage: "url('/assets/image/bg themes/banner.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                  }}
                >
                  {loadingNav ? (
                    <p className="text-sm text-gray-500 py-4 px-2">Loading...</p>
                  ) : menuColumns.length === 0 ? (
                    <p className="text-sm text-gray-500 py-4 px-2">
                      No products to show yet.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                      {menuColumns.map((column, colIdx) => (
                        <div key={colIdx} className="min-w-0">
                          {column.map((cat) => (
                            <div key={cat.id} className="mb-6 min-w-0">
                              <h4 className="font-bold text-gray-800 mb-2 break-words">
                                {cat.name}
                              </h4>
                              <div className="space-y-1">
                                {cat.products.map((p) => {
                                  const Icon = p.icon;
                                  return (
                                    <Link
                                      key={p.id}
                                      to={p.link}
                                      onClick={() => setProductDropdown(false)}
                                      className="flex items-start gap-2 px-2 py-1 text-sm text-gray-700 hover:bg-blue-50 rounded min-w-0"
                                    >
                                      <Icon size={14} className="text-red-500 shrink-0 mt-0.5" />
                                      <span className="font-normal break-words">{p.name}</span>
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <Link to="/career" className="hover:text-[#DD1921]">
            CAREER
          </Link>
          <Link to="/gallery" className="hover:text-[#DD1921]">
            GALLERY
          </Link>
          <Link to="/blog" className="hover:text-[#DD1921]">
            BLOGS
          </Link>
          <Link to="/contact" className="hover:text-[#DD1921]">
            CONTACT US
          </Link>
        </nav>

        <button
          className="forgot md:hidden text-black"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Desktop Bottom Bar */}
      <div className="w-full border-t border-gray-200 hidden md:block">
        <div className="container flex items-center justify-between py-1 mt-1 px-20 relative">
          <div className="flex md:gap-[60px]">
            {/* Categories Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCategoryOpen(true)}
              onMouseLeave={() => setCategoryOpen(false)}
            >
              <div className="flex items-center border border-gray-400 rounded-l-md rounded-r-md w-[210px] cursor-pointer">
                <div className="bg-gradient-to-r from-[#2457AA] to-[#3C7DD9] rounded-l-md px-3 py-2 flex items-center justify-center">
                  <Menu size={20} className="text-white" />
                </div>
                <div className="bg-white px-6 py-1.5 rounded-r-md flex-1">
                  <Link to="/productmain" className="text-black font-medium">
                    All Categories
                  </Link>
                </div>
              </div>
              {categoryOpen && (
                <div className="absolute top-full left-0 w-[210px] bg-white shadow-lg z-50 max-h-64 overflow-y-auto">
                  {allProducts.length === 0 ? (
                    <p className="px-4 py-2 text-sm text-gray-400">
                      No products yet.
                    </p>
                  ) : (
                    allProducts.map((product) => {
                      const Icon = product.icon;
                      return (
                        <Link
                          key={product.id}
                          to={product.link}
                          className="flex items-start gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 min-w-0"
                        >
                          <Icon size={16} className="text-red-500 shrink-0 mt-0.5" />
                          <span className="break-words">{product.name}</span>
                        </Link>
                      );
                    })
                  )}
                </div>
              )}
            </div>

            {/* SEARCH BAR */}
            <div ref={searchRef} className="flex flex-1 md:w-[600px] mx-6">
              <input
                type="text"
                placeholder="Search Here..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                onFocus={() =>
                  searchQuery &&
                  setSuggestions(
                    allProducts
                      .filter((p) =>
                        p.name.toLowerCase().includes(searchQuery.toLowerCase())
                      )
                      .slice(0, 8)
                  )
                }
                className="flex-1 px-4 py-2 bg-white border rounded-l-md border-gray-400 outline-none"
              />
              <button className="bg-gradient-to-r from-[#2457AA] to-[#3C7DD9] rounded-r-md px-5 flex items-center justify-center">
                <Search size={22} className="text-white" />
              </button>

              {/* Suggestions */}
              {suggestions.length > 0 && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-1 bg-white shadow-lg z-50 rounded-md border border-gray-100 max-h-64 w-[400px] overflow-y-auto">
                  {suggestions.map((p) => (
                    <SuggestionItem key={p.id} p={p} />
                  ))}
                </div>
              )}
            </div>
          </div>

          <button
            onClick={() => setQuoteOpen(true)}
            className="bg-gradient-to-r from-[#2457AA] to-[#3C7DD9] rounded-md text-white px-5 py-2 font-medium shadow-md transition-colors transform hover:scale-105 motion-safe:animate-bounce"
          >
            Get a Quote
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        ></div>
        <div className="relative bg-white w-72 h-full shadow-xl p-6 flex flex-col overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <Link to="/" onClick={() => setIsOpen(false)}>
              <img
                src="/assets/image/Logo_1.png"
                alt="Logo"
                className="h-12 w-24"
              />
            </Link>
            <button onClick={() => setIsOpen(false)}>
              <X size={24} className="text-gray-700" />
            </button>
          </div>

          <nav className="flex flex-col gap-3 text-[15px] font-medium">
            <Link
              to="/"
              className="text-[#DD1921]"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link to="/about" onClick={() => setIsOpen(false)}>
              About Us
            </Link>

            <div>
              <button
                className="flex items-center justify-between w-full text-left"
                onClick={() => setMobileProductOpen(!mobileProductOpen)}
              >
                <span>Our Products</span>
                {mobileProductOpen ? (
                  <ChevronUp size={18} />
                ) : (
                  <ChevronDown size={18} />
                )}
              </button>
              {mobileProductOpen && (
                <div className="mt-2 ml-3 border-l border-gray-200 pl-3 flex flex-col gap-3 max-h-[400px] overflow-y-auto">
                  {mainCategories.length === 0 ? (
                    <p className="text-sm text-gray-400 py-2">
                      No products yet.
                    </p>
                  ) : (
                    mainCategories.map((cat) => (
                      <div key={cat.id} className="mt-3 min-w-0">
                        <h4 className="font-bold text-gray-800 text-sm break-words">
                          {cat.name}
                        </h4>
                        <div className="mt-1 space-y-1">
                          {cat.products.map((p) => {
                            const Icon = p.icon;
                            return (
                              <Link
                                key={p.id}
                                to={p.link}
                                onClick={() => {
                                  setIsOpen(false);
                                  setMobileProductOpen(false);
                                }}
                                className="flex items-start gap-2 text-sm text-gray-700 hover:text-[#DD1921] min-w-0"
                              >
                                <Icon size={14} className="text-red-500 shrink-0 mt-0.5" />
                                <span className="font-normal break-words">{p.name}</span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            <Link to="/career" onClick={() => setIsOpen(false)}>
              Career
            </Link>
            <Link to="/gallery" onClick={() => setIsOpen(false)}>
              Gallery
            </Link>
            <Link to="/blog" onClick={() => setIsOpen(false)}>
              Blogs
            </Link>
            <Link to="/contact" onClick={() => setIsOpen(false)}>
              Contact Us
            </Link>
          </nav>

          {/* Mobile Search */}
          <button
            onClick={() => {
              setQuoteOpen(true);
              setIsOpen(false);
            }}
            className="mt-6 bg-gradient-to-r from-[#2457AA] to-[#3C7DD9] text-white px-5 py-3 rounded-lg font-medium shadow-md hover:bg-[#1e4a91] transition"
          >
            Get a Quote
          </button>
        </div>
      </div>

      {/* Quote Modal */}
      {quoteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setQuoteOpen(false)}
          ></div>
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-sm z-50 overflow-hidden">
            <div className="bg-gradient-to-r from-[#2457AA] to-[#3a7ad9] p-4 text-white">
              <h2 className="text-xl font-bold">Get a Quote</h2>
              <p className="text-blue-100 text-sm mt-0.5">
                We'll get back to you shortly
              </p>
              <button
                className="absolute top-3 right-3 text-white hover:text-red-400 transition-colors"
                onClick={() => setQuoteOpen(false)}
              >
                <X size={22} />
              </button>
            </div>
            <form
              className="p-5 space-y-5"
              action="https://formsubmit.co/rkgroupcnc@gmail.com"
              method="POST"
              target="_blank"
            >
              <input type="hidden" name="_captcha" value="false" />
              <input
                type="hidden"
                name="_subject"
                value="New Quote Request from Website"
              />
              <input type="hidden" name="_template" value="box" />
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User size={16} className="text-gray-400" />
                </div>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Full Name"
                  required
                  className="w-full border border-gray-200 px-9 py-2.5 rounded-lg outline-none focus:border-[#2457AA] focus:ring-2 focus:ring-blue-100 transition-all text-sm"
                />
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail size={16} className="text-gray-400" />
                </div>
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email Address"
                  required
                  className="w-full border border-gray-200 px-9 py-2.5 rounded-lg outline-none focus:border-[#2457AA] focus:ring-2 focus:ring-blue-100 transition-all text-sm"
                />
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Phone size={16} className="text-gray-400" />
                </div>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Your Phone Number"
                  pattern="[0-9]{10}"
                  required
                  className="w-full border border-gray-200 px-9 py-2.5 rounded-lg outline-none focus:border-[#2457AA] focus:ring-2 focus:ring-blue-100 transition-all text-sm"
                />
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 pt-2 pointer-events-none">
                  <MessageSquare size={16} className="text-gray-400" />
                </div>
                <textarea
                  name="message"
                  placeholder="Tell us about your requirements..."
                  rows={3}
                  required
                  className="w-full border border-gray-200 px-9 py-2.5 rounded-lg outline-none focus:border-[#2457AA] focus:ring-2 focus:ring-blue-100 transition-all text-sm resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#2457AA] to-[#3a7ad9] text-white font-medium py-2.5 rounded-lg shadow-md hover:from-[#1e4a91] hover:to-[#2d65c1] transition-all transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#2457AA] focus:ring-opacity-50 text-sm"
              >
                Submit Request
              </button>
            </form>
            <div className="bg-gray-50 p-3 border-t border-gray-100 text-center text-xs text-gray-500">
              We value your privacy and promise to keep your information secure.
            </div>
          </div>
        </div>
      )}
    </header>
  );
}