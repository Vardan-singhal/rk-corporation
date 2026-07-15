import React from "react";
import {
  FaFacebookF,
  FaGoogle,
  FaInstagram,
  FaTwitter,
  FaWhatsapp,
} from "react-icons/fa";
import { useEffect, useState } from "react";
import teamService from "../../services/teamService";

const AboutUs = () => {
  const features = [
    {
      title: "Our Vision",
      description:
        "To provide exceptional, innovative technology at the most cost-effective prices, continuously striving to meet and exceed customer expectations with integrity, sustainability, growth, reliability, and excellence.",
      bgColor: "bg-[#2457AA]",
      textColor: "text-white",
    },
    {
      title: "Our Mission",
      description:
        "To design and deliver world-class CNC Routers that are reliable, high-quality, and energy-efficient, empowering industries like furniture, signage, and interior designing with durable machines and strong after-sales support.",
      bgColor: "bg-[#FFD200]",
      textColor: "text-black",
    },
    {
      title: "Core Values",
      description:
        "Integrity, innovation, customer focus, quality, sustainability, commitment, trust, excellence, transparency, reliability, growth, responsibility, collaboration, accountability, respect, creativity, adaptability, dedication, teamwork, professionalism.",
      bgColor: "bg-[#02112B]",
      textColor: "text-white",
    },
  ];

  const [team, setTeam] = useState({
  description: "",
  members: [],
});


useEffect(() => {
  const fetchTeam = async () => {
    try {
      const data = await teamService.getTeam();
      setTeam(data);
    } catch (err) {
      console.log(err);
    }
  };

  fetchTeam();
}, []);
  const teamMembers = [
    {
      name: "Danial Jain",
      role: "Mechanical Engineer",
      avatar:
        "https://themes.adnanshoukat.com/designsbridge/esoxspec/images/team-1.jpg",
      social: {
        facebook: "#",
        twitter: "#",
        google: "#",
        instagram: "#",
        phone: "#",
      },
    },
    {
      name: "Margorie Hych",
      role: "Testing Manager",
      avatar:
        "https://themes.adnanshoukat.com/designsbridge/esoxspec/images/team-2.jpg",
      social: {
        facebook: "#",
        twitter: "#",
        google: "#",
        instagram: "#",
        phone: "#",
      },
    },
    {
      name: "Cheryl Ray",
      role: "Interior Designer",
      avatar:
        "https://themes.adnanshoukat.com/designsbridge/esoxspec/images/team-3.jpg",
      social: {
        facebook: "#",
        twitter: "#",
        google: "#",
        instagram: "#",
        phone: "#",
      },
    },
  ];

  return (
    <section className="bg-gray-50">
      {/* ✅ Banner Section */}
      <section className="w-full relative overflow-hidden">
        {/* Mobile Banner */}
        <img
          src="/assets/image/banner/ABOUT-US-mobile-view.jpg"
          className="block md:hidden w-full h-[250px] h- object-fill"
          alt="Mobile Banner"
        />
        {/* Desktop Banner */}
        <img
          src="/assets/image/banner/rk-about-us1.jpg"
          className="hidden md:block w-full h-auto object-cover"
          alt="Desktop Banner"
        />
      </section>

      {/* First Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-8 py-10 lg:py-10">
        {/* Left Content */}
        <div className="lg:w-1/2 text-justify">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">
            About Us
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            Established in 2002, we are a premium Manufacturer, Supplier, and
            Distributor of CNC Routers and industrial machines, dedicated to
            providing high-quality, innovative, and reliable solutions to a
            diverse range of industries. With over two decades of experience, we
            have developed an extensive and flawless product line that includes
            CNC Routers, Wood CNC Routers, 3D CNC Routers, Engraving Machines,
            Stone CNC Routers, Door CNC Routers, and numerous specialized
            machines designed to meet specific industrial needs.
          </p>
          <p className="text-sm sm:text-base leading-relaxed">
            Our strong market credibility, vast technical expertise,
            customer-centric approach, and stringent quality-driven operations
            enable us to consistently exceed client expectations. By offering
            exceptional products, comprehensive after-sales support, customized
            solutions, and continuous guidance, we have successfully built
            long-term relationships and trust with customers across India.
          </p>
        </div>

        {/* Right Image */}
        <div className="lg:w-1/2 flex justify-center lg:justify-end mt-6 lg:mt-0">
          <video
            src="/assets/video/about.mp4"
            className="w-full max-w-lg h-auto rounded-md shadow-lg object-cover"
            autoPlay
            loop
            muted
            playsInline
          ></video>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-8 lg:py-2">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row w-full overflow-hidden shadow-lg">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`flex-1 p-4 sm:p-6 flex flex-col ${feature.bgColor}`}
              >
                <h3
                  className={`text-lg sm:text-xl font-bold mb-2 sm:mb-3 ${feature.textColor}`}
                >
                  {feature.title}
                </h3>
                <p
                  className={`text-xs sm:text-sm ${feature.textColor} leading-relaxed`}
                >
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Third Section (Image Left, Content Right) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-8 py-10 lg:py-4">
        {/* Left Image */}
        <div className="lg:w-1/2 flex justify-center lg:justify-start">
          <img
            src="https://www.bweld.in/frontend/assets/img/about/c-policy.png"
            alt="Advanced Welding"
            className="w-full max-w-lg h-auto rounded-md shadow-lg"
          />
        </div>

        {/* Right Content */}
        <div className="lg:w-1/2 text-justify">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">
            Customer Policy
          </h2>
          <p className="text-sm sm:text-base leading-relaxed">
            At our company, we strongly believe in transparent dealings, ethical
            business practices, and complete customer satisfaction. Every
            machine we manufacture is meticulously designed and engineered for
            maximum durability, reliability, operational efficiency, and
            long-term performance.
          </p>
          <p className="mt-4 text-sm sm:text-base leading-relaxed">
            To ensure smooth and uninterrupted functioning, we provide
            comprehensive after-sales support including installation training,
            onsite assistance, operational guidance, detailed user manuals,
            timely spare parts supply, technical consultation, preventive
            maintenance, troubleshooting, software updates, process
            optimization, performance monitoring, safety instructions, warranty
            support, staff training, and customized solutions tailored to
            specific client requirements.
          </p>
        </div>
      </div>

      {/* Fourth Section (Image Right, Content Left) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-8 py-10 lg:py-4">
        {/* Left Content */}
        <div className="lg:w-1/2 text-justify order-2 lg:order-1">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">
            People Development & Growth (People Policy)
          </h2>
          <p className="text-sm sm:text-base leading-relaxed">
            Our people are the cornerstone of our success and the driving force
            behind our innovation and growth. With a dedicated team of over 50
            staff members and 15 highly skilled engineers, we emphasize
            continuous training, professional development, and skill enhancement
            to ensure that every individual reaches their full potential.
          </p>
          <p className="mt-4 text-sm sm:text-base leading-relaxed">
            We foster a culture that encourages innovation, technical
            excellence, and collaboration, while creating a safe, supportive,
            and growth-oriented workplace. By providing opportunities for
            long-term career advancement, mentoring, and exposure to advanced
            technologies, we aim to build a motivated workforce that contributes
            meaningfully to organizational success.
          </p>
        </div>

        {/* Right Image */}
        <div className="lg:w-1/2 flex justify-center lg:justify-end order-1 lg:order-2">
          <img
            src="https://www.bweld.in/frontend/assets/img/about/p-policy.png"
            alt="Why Choose Us"
            className="w-full max-w-lg h-auto rounded-md shadow-lg"
          />
        </div>
      </div>

      {/* Testimonials Section */}
      <section className="py-6 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Our Team</h2>
            <p className="text-gray-600 max-w-xl mx-auto">
  {team.description}
</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-24 max-w-6xl mx-auto">
            {team.members.map((member) => (
              <div key={member._id} className="relative text-center group">
                <div className="relative">
                  <img
                    src={`${
  (import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api").replace(
    /\/api$/,
    ""
  )
}${member.image}`}
                    alt={member.name}
                    className="w-full h-96 object-cover"
                  />

                  <div className="absolute bottom-14 right-0 transform translate-x-14">
                    <span className="px-4 py-2 text-white font-medium bg-[#DD1921] group-hover:bg-black transition-colors duration-300 ">
                      {member.name}
                    </span>
                  </div>
                </div>

                <p className="italic text-gray-700 mt-3">{member.designation}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
};

export default AboutUs;
