import React from "react";
import { GiTechnoHeart, GiElectric, GiShield } from "react-icons/gi";

function Aboutus() {
  const features = [
    {
      title: "Precision Engineering",
      description:
        "Advanced CNC control ensures accurate stone cutting, engraving, and carving with unmatched consistency.",
      icon: <GiTechnoHeart className="text-3xl sm:text-2xl text-blue-600" />,
      bgColor: "bg-[#F6F9FF]",
      textColor: "text-black",
      circleBg: "bg-white",
    },
    {
      title: "High Efficiency",
      description:
        "Powerful motors and smart motion systems deliver faster production with lower power consumption.",
      icon: <GiElectric className="text-3xl sm:text-3xl text-yellow-500" />,
      bgColor: "bg-[#FFD200]",
      textColor: "text-black",
      circleBg: "bg-white",
    },
    {
      title: "Quality Assurance",
      description:
        "Each machine comes with a 1-year warranty and is rigorously tested for performance and durability.",
      icon: <GiShield className="text-3xl sm:text-3xl text-white" />,
      bgColor: "bg-[#02112B]",
      textColor: "text-white",
      circleBg: "bg-blue-600",
    },
  ];

  return (
    <section className="aboutus py-6">
      <div className="max-w-6xl mx-auto px-4">
        {/* Features Container */}
        <div className="flex flex-col md:flex-row w-full">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`flex-1 p-6 flex items-start ${feature.bgColor}`} 
            >
              {/* Icon Circle */}
              <div
                className={`w-16 h-16 sm:w-24 sm:h-10 rounded-full flex items-center justify-center mr-4 shadow-md transform transition-transform duration-500 hover:-translate-y-2 hover:scale-110 ${feature.circleBg}`}
              >
                {feature.icon}
              </div>

              <div className="flex flex-col">
                <h3
                  className={`text-lg sm:text-xl font-semibold mb-1 ${feature.textColor}`}
                >
                  {feature.title}
                </h3>
                <p className={`text-sm sm:text-base ${feature.textColor}`}>
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Aboutus;
