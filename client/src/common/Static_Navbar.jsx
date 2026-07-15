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
  Monitor,
  Cpu,
  Feather,
  Archive,
  Layers,
  Phone,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Link } from "react-router-dom";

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

  // === ICON MAPPING FUNCTION ===
  const getIconForProduct = (name) => {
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

  // === 7 MAIN CATEGORIES ===
  const mainCategories = [
    {
      name: "Stone CNC Router",
      products: [
        { name: "Stone CNC Router", link: "/product/Stone-CNC-Router-1" },
        {
          name: "Stone CNC Router Machine",
          link: "/product/Stone-CNC-Router-Machine",
        },
        { name: "Stone CNC Router", link: "/product/Stone-CNC-Router" },
        {
          name: "8x4 Feet Stone CNC Router",
          link: "/product/8x4-Feet-Stone-CNC-Router",
        },
        {
          name: "Heavy Duty Stone CNC Router",
          link: "/product/Heavy-Duty-Stone-CNC-Router",
        },
        {
          name: "Multi Spindle CNC Router",
          link: "/product/Multi-Purpose-Stone-CNC-Router",
        },
        {
          name: "Double Head Stone CNC Router",
          link: "/product/Double-Head-Stone-CNC-Router",
        },
        {
          name: "Stone CNC Router Double Head",
          link: "/product/Stone-CNC-Router-Double-Head",
        },
        { name: "Stone CNC Router", link: "/product/Stone-CNC-Router-2" },
        {
          name: "Stone CNC Router With Rotary",
          link: "/product/Stone-CNC-Router-With-Rotary",
        },
        {
          name: "Marble Engraving CNC Router Machine",
          link: "/product/Marble-Engraving-CNC-Router-Machine",
        },
        {
          name: "Multi Purpose Stone CNC Router",
          link: "/product/Multi-Purpose-Stone-CNC-Router",
        },
        { name: "3D Stone CNC Machine", link: "/product/3D-Stone-CNC-Router" },
        {
          name: "Stone CNC Router Machine",
          link: "/product/Stone-CNC-Router-Machine",
        },
        {
          name: "Stone cnc router machine model 2036",
          link: "/product/Stone-cnc-router-machine-model-2036",
        },
        {
          name: "Stone Profile Cutting Machine",
          link: "/product/Stone-Profile-Cutting-Machine",
        },
        {
          name: "Stone cnc router model 2536 single head",
          link: "/product/Stone-cnc-router-model-2536-single-head",
        },
        {
          name: "Stone Pillar Carving Machine Model 3036",
          link: "/product/Stone-Pillar-Carving-Machine-Model-3036",
        },
        {
          name: "Multi Spindle CNC Router",
          link: "/product/Multi-Spindle-CNC-Router",
        },
      ].map((p) => ({ ...p, icon: getIconForProduct(p.name) })),
    },
    {
      name: "Stone Engraving CNC Router",
      products: [
        {
          name: "Stone Engraving CNC Router",
          link: "/product/Stone-Engraving-CNC-Router",
        },
        {
          name: "Stone CNC Router Machine",
          link: "/product/Stone-CNC-Router-Machine-1",
        },
        {
          name: "Stone Cutting CNC Router Machine",
          link: "/product/Stone-Cutting-CNC-Router-Machine",
        },
        {
          name: "Double Spindle Stone CNC Router",
          link: "/product/Double-Spindle-Stone-CNC-Router",
        },
        {
          name: "Stone Engraving CNC Router",
          link: "/product/Stone-Engraving-CNC-Router-1",
        },
        {
          name: "Stone Carving CNC Machine",
          link: "/product/Stone-Carving-CNC-Machine",
        },
        {
          name: "Marble Engraving Stone CNC Router",
          link: "/product/Marble-Engraving-Stone-CNC-Router",
        },
      ].map((p) => ({ ...p, icon: getIconForProduct(p.name) })),
    },
    {
      name: "Wood Engraving CNC Router",
      products: [
        {
          name: "Wood Engraving CNC Router Machine",
          link: "/product/Wood-Engraving-CNC-Router-Machine",
        },
        { name: "CNC Rotary Machine", link: "/product/CNC-Rotary-Machine" },
      ].map((p) => ({ ...p, icon: getIconForProduct(p.name) })),
    },
    {
      name: "Wood CNC Routers",
      products: [
        { name: "Wood CNC Router", link: "/product/Wood-CNC-Router" },
        {
          name: "Wood Cutting CNC Routers",
          link: "/product/Wood-Cutting-CNC-Routers",
        },
        { name: "CNC Router", link: "/product/CNC-Router-1" },
        {
          name: "Wood Pattern CNC Router",
          link: "/product/Wood-Pattern-CNC-Router",
        },
      ].map((p) => ({ ...p, icon: getIconForProduct(p.name) })),
    },
    {
      name: "Woodworking CNC Router",
      products: [
        {
          name: "Pneumatic Tool Changing Woodworking CNC Router",
          link: "/product/Pneumatic-Tool-Changing-Woodworking-CNC-Router",
        },
        {
          name: "High Speed Woodworking CNC Router",
          link: "/product/High-Speed-Woodworking-CNC-Router",
        },
        {
          name: "3D Woodworking CNC Router",
          link: "/product/3D-Woodworking-CNC-Router",
        },
        {
          name: "Vacuum Bed CNC Router",
          link: "/product/Vacuum-Bed-CNC-Router",
        },
      ].map((p) => ({ ...p, icon: getIconForProduct(p.name) })),
    },
    {
      name: "Door CNC Router",
      products: [
        {
          name: "Door Engraving CNC Router Machine",
          link: "/product/Door-Engraving-CNC-Router-Machine",
        },
        {
          name: "Door Cutting CNC Router",
          link: "/product/Door-Cutting-CNC-Router",
        },
        {
          name: "Wood Door CNC Router Machine",
          link: "/product/Wood-Door-CNC-Router-Machine",
        },
        { name: "Door CNC Router", link: "/product/Door-CNC-Router" },
      ].map((p) => ({ ...p, icon: getIconForProduct(p.name) })),
    },
    {
      name: "Furniture CNC Routers",
      products: [
        { name: "Furniture CNC Router", link: "/product/Furniture-CNC-Router" },
        { name: "CNC Router", link: "/product/CNC-Router" },
      ].map((p) => ({ ...p, icon: getIconForProduct(p.name) })),
    },
  ];

  // === REMAINING PRODUCTS (FIXED) ===
  const otherProducts = [
    { name: "Mini CNC Router", link: "/product/Mini-CNC-Router" },
    { name: "Door ATC CNC Routers", link: "/product/Door-ATC-CNC-Routers" },
    {
      name: "Metal Cutting CNC Router",
      link: "/product/Metal-Cutting-CNC-Router",
    },
    { name: "Pillar Carving Machine", link: "/product/Pillar-Carving-Machine" },
    { name: "CNC Router With Rotary", link: "/product/CNC-Router-With-Rotary" },
    {
      name: "Automatic Tool Changing CNC Router",
      link: "/product/Automatic-Tool-Changing-CNC-Router",
    },
    {
      name: "Woodworking CNC Router With Dust Collector and Vacuum System",
      link: "/product/Woodworking-CNC-Router-With-Dust-Collector-and-Vacuum-System",
    },
    {
      name: "Plasma Cutting Machine With Serrated Table",
      link: "/product/Plasma-Cutting-Machine-With-Serrated-Table",
    },
    { name: "Engraver CNC Router", link: "/product/Engraver-CNC-Router" },
    { name: "Multi-Head CNC Router", link: "/product/Multi-Head-CNC-Router" },
    { name: "4 Axis CNC Router", link: "/product/4-Axis-CNC-Router" },
    {
      name: "Acrylic Flaming Machine",
      link: "/product/Acrylic-Flaming-Machine",
    },
    { name: "Metal Laser Machine", link: "/product/Metal-Laser-Machine" },
    {
      name: "Wood Carving CNC Router",
      link: "/product/Wood-Carving-CNC-Router",
    },
    { name: "Granite CNC Router", link: "/product/Granite-CNC-Router" },
    {
      name: "Laser Engraving Machine",
      link: "/product/Laser-Engraving-Machine",
    },
    {
      name: "Leather Cutting Machine",
      link: "/product/Leather-Cutting-Machine",
    },
    {
      name: "CNC Router With 2 Spindle",
      link: "/product/CNC-Router-With-2-Spindle",
    },
    {
      name: "Glass Engraving CNC Machine",
      link: "/product/Glass-Engraving-CNC-Machine",
    },
  ].map((p) => ({ ...p, icon: getIconForProduct(p.name) }));

  // === ALL PRODUCTS ===
  const allProducts = [
    ...mainCategories.flatMap((cat) => cat.products),
    ...otherProducts,
  ];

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
  }, [searchQuery]);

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
        className="flex items-center gap-2 px-2 py-1 text-sm text-gray-700 hover:bg-blue-50 rounded"
      >
        <Icon size={14} className="text-red-500" />
        <span className="font-normal">{p.name}</span>
      </Link>
    );
  };

  return (
    <header className="w-full bg-white overflow-x relative">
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
            className="relative"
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
              <div
                className="absolute top-6 right-0 -left-[80px] -translate-x-1/2 bg-white shadow-lg z-50 rounded-md border border-gray-100 w-[100vw] p-5"
                style={{
                  backgroundImage: "url('/assets/image/bg themes/banner.jpg')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat:"no-repeat",
                }}
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-h-[80vh] overflow-y-auto pr-2">
                  {/* COLUMN 1 */}
                  <div className="min-w-[220px]">
                    <h4 className="font-bold text-gray-800 mb-2">
                      {mainCategories[0].name}
                    </h4>
                    <div className="space-y-1">
                      {mainCategories[0].products.map((p, i) => {
                        const Icon = p.icon;
                        return (
                          <Link
                            key={i}
                            to={p.link}
                            onClick={() => setProductDropdown(false)}
                            className="flex items-center gap-2 px-2 py-1 text-sm text-gray-700 hover:bg-blue-50 rounded"
                          >
                            <Icon size={14} className="text-red-500" />
                            <span className="font-normal">{p.name}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  {/* COLUMN 2 */}
                  <div className="min-w-[220px]">
                    {mainCategories.slice(1, 4).map((cat, idx) => (
                      <div key={idx} className="mb-6">
                        <h4 className="font-bold text-gray-800 mb-2">
                          {cat.name}
                        </h4>
                        <div className="space-y-1">
                          {cat.products.map((p, i) => {
                            const Icon = p.icon;
                            return (
                              <Link
                                key={i}
                                to={p.link}
                                onClick={() => setProductDropdown(false)}
                                className="flex items-center gap-2 px-2 py-1 text-sm text-gray-700 hover:bg-blue-50 rounded"
                              >
                                <Icon size={14} className="text-red-500" />
                                <span className="font-normal">{p.name}</span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* COLUMN 3 */}
                  <div className="min-w-[220px]">
                    {mainCategories.slice(4, 7).map((cat, idx) => (
                      <div key={idx} className="mb-6">
                        <h4 className="font-bold text-gray-800 mb-2">
                          {cat.name}
                        </h4>
                        <div className="space-y-1">
                          {cat.products.map((p, i) => {
                            const Icon = p.icon;
                            return (
                              <Link
                                key={i}
                                to={p.link}
                                onClick={() => setProductDropdown(false)}
                                className="flex items-center gap-2 px-2 py-1 text-sm text-gray-700 hover:bg-blue-50 rounded"
                              >
                                <Icon size={14} className="text-red-500" />
                                <span className="font-normal">{p.name}</span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* COLUMN 4 */}
                  <div className="min-w-[220px]">
                    <h4 className="font-bold text-gray-800 mb-2">
                      Other Products
                    </h4>
                    <div className="space-y-1">
                      {otherProducts.map((p, i) => {
                        const Icon = p.icon;
                        return (
                          <Link
                            key={i}
                            to={p.link}
                            onClick={() => setProductDropdown(false)}
                            className="flex items-center gap-2 px-2 py-1 text-sm text-gray-700 hover:bg-blue-50 rounded"
                          >
                            <Icon size={14} className="text-red-500" />
                            <span className="font-normal">{p.name}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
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
                  {allProducts.map((product, index) => {
                    const IconComponent = product.icon;
                    return (
                      <Link
                        key={index}
                        to={product.link}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-blue-50"
                      >
                        <IconComponent size={16} className="text-red-500" />
                        {product.name}
                      </Link>
                    );
                  })}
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
                  {suggestions.map((p, i) => (
                    <SuggestionItem key={i} p={p} />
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
                  {mainCategories.map((cat, idx) => (
                    <div key={idx} className="mt-3">
                      <h4 className="font-bold text-gray-800 text-sm">
                        {cat.name}
                      </h4>
                      <div className="mt-1 space-y-1">
                        {cat.products.map((p, i) => {
                          const Icon = p.icon;
                          return (
                            <Link
                              key={i}
                              to={p.link}
                              onClick={() => {
                                setIsOpen(false);
                                setMobileProductOpen(false);
                              }}
                              className="flex items-center gap-2 text-sm text-gray-700 hover:text-[#DD1921]"
                            >
                              <Icon size={14} className="text-red-500" />
                              <span className="font-normal">{p.name}</span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                  <div className="mt-4 pt-3 border-t">
                    <h4 className="font-bold text-gray-800 text-sm">
                      Other Products
                    </h4>
                    <div className="mt-1 space-y-1">
                      {otherProducts.map((p, i) => {
                        const Icon = p.icon;
                        return (
                          <Link
                            key={i}
                            to={p.link}
                            onClick={() => {
                              setIsOpen(false);
                              setMobileProductOpen(false);
                            }}
                            className="flex items-center gap-2 text-sm text-gray-700 hover:text-[#DD1921]"
                          >
                            <Icon size={14} className="text-red-500" />
                            <span className="font-normal">{p.name}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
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
