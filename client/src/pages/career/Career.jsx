import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  Users,
  LightbulbIcon,
  BarChart,
  DollarSign,
  Heart,
  TrendingUp,
  ToolCase,
  MessageSquare,
} from "lucide-react";
import {
  FaFacebookF,
  FaTwitter,
  FaGoogle,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";
import { getJobs, applyToJob } from "../../services/careerService";

const Careers = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedJob, setSelectedJob] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    resume: null,
    coverLetter: "",
  });

  const [submitStatus, setSubmitStatus] = useState(""); // "", "loading", "success", "error"
  const [submitError, setSubmitError] = useState("");

  // --- DATA (loaded from the backend) ---
  const [jobOpenings, setJobOpenings] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const jobs = await getJobs();
        setJobOpenings(jobs.map((j) => ({ ...j, id: j._id })));
      } catch (err) {
        console.error("Failed to load job openings:", err);
      } finally {
        setLoadingJobs(false);
      }
    };

    fetchJobs();
  }, []);

  const departments = [
    "all",
    ...new Set(jobOpenings.map((job) => job.department)),
  ];

  const benefits = [
    {
      title: "Competitive Salary",
      desc: "We offer industry-leading compensation packages",
      icon: <DollarSign className="w-8 h-8 mx-auto text-blue-500" />,
    },
    {
      title: "Health & Wellness",
      desc: "Comprehensive medical, dental, and vision insurance",
      icon: <Heart className="w-8 h-8 mx-auto text-red-500" />,
    },
    {
      title: "Career Growth",
      desc: "Opportunities for professional development and advancement",
      icon: <TrendingUp className="w-8 h-8 mx-auto text-green-500" />,
    },
    {
      title: "Modern Tools",
      desc: "Work with state-of-the-art equipment and technology",
      icon: <ToolCase className="w-8 h-8 mx-auto text-gray-500" />,
    },
  ];

  const culturePoints = [
    {
      title: "Innovation at our Core",
      desc: "We are relentless in our pursuit of new ideas that drive the industry forward.",
      icon: <LightbulbIcon className="w-8 h-8 mx-auto text-yellow-500" />,
    },
    {
      title: "Collaboration is Key",
      desc: "We believe the best solutions come from diverse minds working together.",
      icon: <Users className="w-8 h-8 mx-auto text-purple-500" />,
    },
    {
      title: "Meaningful Impact",
      desc: "The work you do here directly contributes to the success of businesses worldwide.",
      icon: <BarChart className="w-8 h-8 mx-auto text-indigo-500" />,
    },
  ];

  // --- LOGIC ---
  const filteredJobs =
    activeTab === "all"
      ? jobOpenings
      : jobOpenings.filter((job) => job.department === activeTab);

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "resume") {
      setFormData({ ...formData, resume: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      resume: null,
      coverLetter: "",
    });
  };

  const closeModal = () => {
    setSelectedJob(null);
    setSubmitStatus("");
    setSubmitError("");
    resetForm();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitStatus("loading");
    setSubmitError("");

    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("phone", formData.phone);
      data.append("coverLetter", formData.coverLetter);
      data.append("resume", formData.resume);

      await applyToJob(selectedJob.id, data);

      setSubmitStatus("success");

      // Give the person a moment to see the confirmation, then close.
      setTimeout(() => {
        closeModal();
      }, 2000);
    } catch (err) {
      setSubmitStatus("error");
      setSubmitError(
        err.response?.data?.message ||
          "Something went wrong. Please try again later."
      );
    }
  };

  // --- ANIMATION VARIANTS ---
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100 },
    },
  };

  const jobCardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
    hover: {
      scale: 1.03,
      y: -5,
      boxShadow:
        "0 10px 25px -5px rgba(0,0,0,0.1), 0 5px 10px -5px rgba(0,0,0,0.04)",
      transition: { type: "spring", stiffness: 400, damping: 17 },
    },
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="w-full bg-gray-600">
        {/* Mobile Banner */}
        <img
          src="/assets/image/banner/Career-mobile-view.jpg"
          className="block md:hidden w-full h-[250px] object-fill"
          alt="Career Mobile Banner"
        />
        {/* Desktop Banner */}
        <img
          src="/assets/image/banner/rk-career.jpg"
          alt="Career Desktop Banner"
          className="hidden md:block w-full h-auto object-cover max-h-96"
        />
      </section>

      {/* Benefits Section */}
      <section className="py-6">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Why You'll Love Working With Us
          </motion.h2>
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {benefits.map((benefit, i) => (
              <motion.div
                key={i}
                className="bg-white p-6 md:p-8 rounded-xl shadow-lg text-center border-t-4 border-blue-500"
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -10 }}
              >
                <div className="mb-4">{benefit.icon}</div>
                <h3 className="text-lg md:text-xl font-semibold mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 text-sm md:text-base">
                  {benefit.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-6 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Briefcase className="w-10 h-10 md:w-12 md:h-12 mx-auto text-blue-600 mb-4" />
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
              Our Culture & Values
            </h2>
            <p className="max-w-3xl mx-auto text-gray-600 text-sm md:text-base mb-8 md:mb-12 px-4">
              We're building more than just machines; we're building a community
              where every member is empowered to do their best work.
            </p>
          </motion.div>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {culturePoints.map((point, i) => (
              <motion.div
                key={i}
                className="p-6 md:p-8 text-center"
                variants={itemVariants}
              >
                <div className="mb-4">{point.icon}</div>
                <h3 className="text-lg md:text-xl font-semibold mb-2">
                  {point.title}
                </h3>
                <p className="text-gray-600 text-sm md:text-base">
                  {point.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Jobs Section */}
      <section
        className="py-8 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/image/bg themes/IMG-20250725-WA0014.jpg')",
        }}
      >
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-8 md:mb-10"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Current Openings
          </motion.h2>

          <div className="flex flex-wrap justify-center mb-8 md:mb-12 gap-2 md:gap-3 px-2">
            {departments.map((dept) => (
              <motion.button
                key={dept}
                className={`px-3 py-1.5 md:px-5 md:py-2 rounded-full font-medium text-xs md:text-sm transition-colors duration-300 ${
                  activeTab === dept
                    ? "bg-blue-600 text-white shadow-md"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
                onClick={() => setActiveTab(dept)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {dept === "all" ? "All Departments" : dept}
              </motion.button>
            ))}
          </div>

          {loadingJobs ? (
            <p className="text-center text-gray-500">Loading openings...</p>
          ) : filteredJobs.length === 0 ? (
            <p className="text-center text-gray-500">
              No openings right now. Check back soon!
            </p>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            >
              <AnimatePresence>
                {filteredJobs.map((job) => (
                  <motion.div
                    layout
                    key={job.id}
                    className="bg-white p-4 md:p-6 rounded-xl shadow-lg border-l-4 border-blue-600"
                    variants={jobCardVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    whileHover="hover"
                  >
                    <h3 className="text-lg md:text-xl font-bold mb-2">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap gap-1.5 md:gap-2 mb-3 md:mb-4">
                      <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 md:px-3 md:py-1 rounded-full">
                        {job.department}
                      </span>
                      <span className="bg-green-100 text-green-800 text-xs px-2 py-0.5 md:px-3 md:py-1 rounded-full">
                        {job.location}
                      </span>
                      <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 md:px-3 md:py-1 rounded-full">
                        {job.experience}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm md:text-base mb-4 md:mb-6">
                      {job.description}
                    </p>
                    <motion.button
                      className="font-semibold text-blue-600 hover:text-blue-800 transition-colors text-sm md:text-base"
                      onClick={() => setSelectedJob(job)}
                      whileHover={{ x: 5 }}
                    >
                      Apply Now →
                    </motion.button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* Apply Modal */}
      <AnimatePresence>
        {selectedJob && (
          <motion.div
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-2 md:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div
              className="bg-white rounded-xl w-full max-w-md md:max-w-2xl lg:max-w-3xl overflow-hidden shadow-2xl max-h-[95vh] md:max-h-[90vh] mx-2"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-4 md:p-5 text-white">
                <h2 className="text-xl md:text-2xl font-bold">
                  Apply for {selectedJob.title}
                </h2>
                <p className="text-blue-100 text-xs md:text-sm mt-1">
                  {selectedJob.department} • {selectedJob.location}
                </p>
              </div>

              <form
                className="p-4 md:p-6 space-y-4 overflow-y-auto max-h-[calc(95vh-80px)] md:max-h-[calc(90vh-80px)]"
                onSubmit={handleSubmit}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                      required
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                      required
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    placeholder="+1 234 567 890"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Upload Resume * (PDF, DOC, or DOCX)
                  </label>
                  <input
                    type="file"
                    name="resume"
                    accept=".pdf,.doc,.docx"
                    onChange={handleInputChange}
                    className="w-full text-sm md:text-base text-gray-700"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Cover Letter
                  </label>
                  <textarea
                    name="coverLetter"
                    value={formData.coverLetter}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-3 py-2 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    placeholder="Write your cover letter here..."
                  ></textarea>
                </div>

                {submitStatus === "success" && (
                  <p className="text-green-600 text-sm text-center font-medium">
                    ✅ Application submitted successfully! We'll be in touch.
                  </p>
                )}
                {submitStatus === "error" && (
                  <p className="text-red-600 text-sm text-center font-medium">
                    ❌ {submitError}
                  </p>
                )}

                <div className="flex justify-end space-x-2">
                  <button
                    type="button"
                    onClick={closeModal}
                    disabled={submitStatus === "loading"}
                    className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 transition disabled:opacity-60"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitStatus === "loading" || submitStatus === "success"}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-60"
                  >
                    {submitStatus === "loading" ? "Submitting..." : "Submit"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Careers;