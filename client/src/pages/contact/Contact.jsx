import React, { useEffect, useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { getContact, submitEnquiry } from "../../services/contactService";

const API = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export default function ContactPage() {
  const [contactInfo, setContactInfo] = useState({
    email: "rkgroupcnc@gmail.com",
    phones: ["9872563981", "9988558289"],
    address: "Plot No. 322, Sector-Ecotech-1 Exten, Greater Noida",
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  useEffect(() => {
  const fetchContact = async () => {
    try {
      const info = await getContact();

      setContactInfo((prev) => ({
        email: info.email || prev.email,
        phones: info.phones && info.phones.length ? info.phones : prev.phones,
        address: info.address || prev.address,
      }));
    } catch (err) {
      console.error("Failed to load contact info:", err);
    }
  };

  fetchContact();
}, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setStatus("loading");

  try {
    await submitEnquiry(formData);
    setStatus("success");
    setFormData({ name: "", email: "", phone: "", message: "" });
  } catch (error) {
    setStatus("error");
  }
};

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative">
        <div className="relative h-[210px] sm:h-[200px] block md:hidden">
          <img
            src="/assets/image/banner/mobile-view-contact-us.jpg"
            alt="Contact Us Mobile Banner"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative h-[200px] md:h-[300px] hidden md:block">
          <img
            src="/assets/image/banner/contact.jpg"
            alt="Contact Us Banner"
            className="w-full h-full object-fill"
          />
        </div>

        <div className="container mx-auto px-4 -mt-10 md:-mt-16 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto">
            {/* Email Box */}
            <div className="bg-white p-4 md:p-6 shadow-lg rounded-lg flex flex-col items-center text-center transform transition duration-500 hover:scale-105 hover:shadow-xl">
              <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-gray-100 rounded-full mb-3 md:mb-4">
                <Mail className="w-5 h-5 md:w-6 md:h-6 text-[#2457AA] animate-bounce" />
              </div>
              <h3 className="font-bold text-sm md:text-md">Email Us</h3>
              <a
                href={`mailto:${contactInfo.email}`}
                className="text-gray-600 text-xs md:text-sm mt-1 md:mt-2"
              >
                {contactInfo.email}
              </a>
            </div>

            {/* Phone Box */}
            <div className="bg-white p-4 md:p-6 shadow-lg rounded-lg flex flex-col items-center text-center transform transition duration-500 hover:scale-105 hover:shadow-xl">
              <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-gray-100 rounded-full mb-3 md:mb-4">
                <Phone className="text-gray-500 w-5 h-5 md:w-6 md:h-6 animate-pulse" />
              </div>
              <h3 className="font-bold text-sm md:text-md">Call Us</h3>
              <div className="text-gray-600 text-xs md:text-sm mt-1 md:mt-2">
                {contactInfo.phones.map((phone, i) => (
                  <a key={phone} href={`tel:+91${phone}`} className="block">
                    +91 {phone}
                  </a>
                ))}
              </div>
            </div>

            {/* Address Box */}
            <div className="bg-white p-4 md:p-6 shadow-lg rounded-lg flex flex-col items-center text-center transform transition duration-500 hover:scale-105 hover:shadow-xl">
              <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-gray-100 rounded-full mb-3 md:mb-4">
                <MapPin className="text-[#2457AA] w-5 h-5 md:w-6 md:h-6 animate-spin-slow" />
              </div>
              <h3 className="font-bold text-sm md:text-md">Address</h3>
              <p className="text-gray-600 text-xs md:text-sm mt-1 md:mt-2">
                {contactInfo.address}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact + Map Section */}
      <section className="container mx-auto py-8 md:py-6 px-4 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 mt-16 md:mt-10">
        <div className="w-full h-[300px] md:h-[420px] order-2 md:order-1">
          <iframe
            title="map"
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d224124.2289826837!2d77.285346!3d28.631528!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cc18d325e00e7%3A0x4d0c1cdf906a1d9c!2sR%20K%20Corporation!5e0!3m2!1sen!2sin!4v1758521422610!5m2!1sen!2sin"
            className="w-full h-full shadow rounded-lg"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>

        <div className="bg-white p-4 md:p-6 rounded-lg shadow-md order-1 md:order-2">
          <h2 className="flex items-center gap-2 text-lg md:text-xl font-bold mb-4">
            <Send className="w-4 h-4 md:w-5 md:h-5 text-[#2457AA]" />
            Send Us a Message
          </h2>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2457AA] text-sm md:text-base"
                placeholder="Your Name"
                required
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2457AA] text-sm md:text-base"
                placeholder="Email Address"
                required
              />
            </div>
            <div>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2457AA] text-sm md:text-base"
                placeholder="Phone Number"
              />
            </div>
            <div>
              <textarea
                rows="4"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2457AA] text-sm md:text-base"
                placeholder="Your Message Here..."
                required
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full flex items-center justify-center gap-2 bg-[#2457AA] font-bold text-white py-2 rounded-lg text-sm md:text-base disabled:opacity-70"
            >
              {status === "loading" ? "Sending..." : "Send Message"}
              <Send className="w-4 h-4 md:w-5 md:h-5" />
            </button>

            {status === "success" && (
              <p className="text-green-600 text-sm mt-2 text-center font-medium">
                ✅ Message sent successfully! We'll get back to you soon.
              </p>
            )}
            {status === "error" && (
              <p className="text-red-600 text-sm mt-2 text-center font-medium">
                ❌ Something went wrong. Please try again later.
              </p>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}