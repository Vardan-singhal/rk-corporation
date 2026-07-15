import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Banner() {
  const features = [
    {
      desktopImg: "/assets/image/banner/cnc-banner5.jpg",
      mobileImg: "/assets/image/banner/cnc-banner5.jpg",
      bgColor: "bg-black",
      link: "/product/CNC-Router-With-Rotary",
      title: "Rotary CNC Router",
    },
    {
      desktopImg: "/assets/image/banner/Stone-3D-CNC.jpg",
      mobileImg: "/assets/image/banner/Stone-3D-CNC.jpg",
      bgColor: "bg-[#FFD200]",
      link: "/product/3D-Stone-CNC-Router",
      title: "Stone 3D CNC Machine",
    },
    {
      desktopImg: "/assets/image/banner/Stone-CNC-Router-Machine-Model2036.jpg",
      mobileImg: "/assets/image/banner/banner-MOBILE-VIEW.jpg",
      bgColor: "bg-[#02112B]",
      link: "/product/Stone-cnc-router-machine-model-2036",
      title: "Stone CNC Router",
    },
    {
      desktopImg: "/assets/image/banner/Stone-profile-cutting.jpg",
      mobileImg: "/assets/image/banner/rk.jpg",
      bgColor: "bg-[#00B894]",
      link: "/product/Stone-Profile-Cutting-Machine",
      title: "Stone Profile Cutter",
    },
  ];

  const boxVariants = [
    { hidden: { opacity: 0, x: -50 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }, hover: { scale: 1.02 } },
    { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.2 } }, hover: { scale: 1.02, rotate: 1 } },
    { hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.7 } }, hover: { scale: 1.03 } },
    { hidden: { opacity: 0, rotateY: 90 }, visible: { opacity: 1, rotateY: 0, transition: { duration: 0.8 } }, hover: { scale: 1.02 } },
  ];

  const imageVariants = {
    hidden: { scale: 1.1 },
    visible: { scale: 1, transition: { duration: 0.7 } },
    hover: { scale: 1.05, transition: { duration: 0.4 } },
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    hover: { opacity: 1, transition: { duration: 0.3 } },
  };

  const titleVariants = {
    hidden: { y: 20, opacity: 0 },
    hover: { y: 0, opacity: 1, transition: { duration: 0.4 } },
  };

  return (
    <motion.section
      className="bg-gray-50 py-6"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-14">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 auto-rows-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Box 1 */}
          <motion.div
            className="w-full relative "
            variants={boxVariants[0]}
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
          >
            <Link to={features[0].link}>
              <div className={`flex items-center justify-center h-48 ${features[0].bgColor} overflow-hidden relative`}>
                <motion.img
                  src={features[0].desktopImg}
                  alt={features[0].title}
                  className="hidden sm:block h-full w-full object-cover"
                  variants={imageVariants}
                />
                <motion.img
                  src={features[0].mobileImg}
                  alt={features[0].title}
                  className="block sm:hidden h-full w-full object-fill"
                  variants={imageVariants}
                />

                <motion.div
                  className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center"
                  variants={overlayVariants}
                  initial="hidden"
                  whileHover="hover"
                >
                  <motion.span className="text-white text-lg sm:text-xl font-bold" variants={titleVariants}>
                    {features[0].title}
                  </motion.span>
                </motion.div>
              </div>
            </Link>
          </motion.div>

          {/* Box 2 */}
          <motion.div
            className="w-full relative"
            variants={boxVariants[1]}
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
          >
            <Link to={features[1].link}>
              <div className={`flex items-center justify-center h-48 ${features[1].bgColor} overflow-hidden relative`}>
                <motion.img
                  src={features[1].desktopImg}
                  alt={features[1].title}
                  className="hidden sm:block h-full w-full object-cover"
                  variants={imageVariants}
                />
                <motion.img
                  src={features[1].mobileImg}
                  alt={features[1].title}
                  className="block sm:hidden h-full w-full object-fill"
                  variants={imageVariants}
                />

                <motion.div
                  className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center"
                  variants={overlayVariants}
                  initial="hidden"
                  whileHover="hover"
                >
                  <motion.span className="text-white text-lg sm:text-xl font-bold" variants={titleVariants}>
                    {features[1].title}
                  </motion.span>
                </motion.div>
              </div>
            </Link>
          </motion.div>

          {/* Box 4 (tall box) */}
          <motion.div
            className="w-full sm:col-span-2 md:row-span-2 md:col-auto relative"
            variants={boxVariants[3]}
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
          >
            <Link to={features[3].link}>
              <div className={`flex items-center justify-center h-48 md:h-full min-h-[240px] ${features[3].bgColor} overflow-hidden relative`}>
                <motion.img
                  src={features[3].desktopImg}
                  alt={features[3].title}
                  className="hidden sm:block h-full w-full object-cover"
                  variants={imageVariants}
                />
                <motion.img
                  src={features[3].mobileImg}
                  alt={features[3].title}
                  className="block sm:hidden h-full w-full object-fill"
                  variants={imageVariants}
                />

                <motion.div
                  className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center"
                  variants={overlayVariants}
                  initial="hidden"
                  whileHover="hover"
                >
                  <motion.span className="text-white text-lg sm:text-xl font-bold" variants={titleVariants}>
                    {features[3].title}
                  </motion.span>
                </motion.div>
              </div>
            </Link>
          </motion.div>

          {/* Box 3 (wide box) — hidden on mobile */}
          <motion.div
            className="hidden sm:block w-full sm:col-span-2 md:col-span-2 relative"
            variants={boxVariants[2]}
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
          >
            <Link to={features[2].link}>
              <div className={`flex items-center justify-center h-48 ${features[2].bgColor} overflow-hidden relative`}>
                <motion.img
                  src={features[2].desktopImg}
                  alt={features[2].title}
                  className="h-full w-full object-cover"
                  variants={imageVariants}
                />

                <motion.div
                  className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center"
                  variants={overlayVariants}
                  initial="hidden"
                  whileHover="hover"
                >
                  <motion.span className="text-white text-lg sm:text-xl font-bold" variants={titleVariants}>
                    {features[2].title}
                  </motion.span>
                </motion.div>
              </div>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default Banner;
