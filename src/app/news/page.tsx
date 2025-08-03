"use client";
import Navbar from "@/comps/Navbar";
import Footer from "@/comps/Footer";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function NewsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white font-sans overflow-hidden">
      <Navbar />

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative h-[35vh] sm:h-[50vh] md:h-[60vh] lg:h-[85vh] bg-cover bg-center flex items-center justify-center text-white text-center"
        style={{ backgroundImage: "url('/header.jpg')" }}
      ></motion.section>

      {/* News Section */}
      <section className="py-20 px-6 bg-gray-50">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-7xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#0b2344] mb-12">
            Latest Announcements
          </h2>
          <div className="grid gap-10 md:grid-cols-3">
            {/* Nursing */}
            <motion.a
              href="https://web.facebook.com/MandaluyongCST/posts/pfbid05LLiiFx9PabqCUTkdzQrHRF17BT9ThGFLqvbuJNn5bQNgY18CDzhyDnrSwrbGHrhl?rdid=xpJShVCnGUlSKfXT#"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              className="relative group rounded-xl overflow-hidden shadow-lg cursor-pointer"
            >
              <img
                src="/assets/news/1.jpg"
                alt="BS Nursing"
                className="w-full h-80 object-cover transform transition duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                <span className="text-white text-lg font-semibold">View</span>
              </div>
              <div className="absolute bottom-0 left-0 w-full bg-white bg-opacity-90 p-4">
                <h3 className="text-xl font-bold text-[#0b2344]">
                  Bachelor of Science in Nursing
                </h3>
                <p className="text-sm text-gray-700">
                  Nursing education teaches healing while fostering compassion,
                  resilience, and a strong commitment to serving others.
                </p>
              </div>
            </motion.a>

            {/* Public Administration */}
            <motion.a
              href="https://web.facebook.com/MandaluyongCST/posts/pfbid02Tp54auHx4FFtLZ13g4LEDSGDTU64vWi6vMC8GtXkTaDmRBKYcwfnLjSFbw8GHMbxl?rdid=nKcQUYyjKhN7PCiR#"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              className="relative group rounded-xl overflow-hidden shadow-lg cursor-pointer"
            >
              <img
                src="/assets/news/2.jpg"
                alt="Public Administration"
                className="w-full h-80 object-cover transform transition duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                <span className="text-white text-lg font-semibold">View</span>
              </div>
              <div className="absolute bottom-0 left-0 w-full bg-white bg-opacity-90 p-4">
                <h3 className="text-xl font-bold text-[#0b2344]">
                  Bachelor of Public Administration
                </h3>
                <p className="text-sm text-gray-700">
                  Mandaluyong College of Science and Technology now offers
                  Public Administration.
                </p>
              </div>
            </motion.a>

            {/* Physical Education */}
            <motion.a
              href="https://web.facebook.com/share/p/1DnGrjjwRq/?_rdc=1&_rdr#"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              className="relative group rounded-xl overflow-hidden shadow-lg cursor-pointer"
            >
              <img
                src="/assets/news/3.jpg"
                alt="Physical Education"
                className="w-full h-80 object-cover transform transition duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                <span className="text-white text-lg font-semibold">View</span>
              </div>
              <div className="absolute bottom-0 left-0 w-full bg-white bg-opacity-90 p-4">
                <h3 className="text-xl font-bold text-[#0b2344]">
                  Bachelor of Physical Education
                </h3>
                <p className="text-sm text-gray-700">
                  Mandaluyong College of Science and Technology now offers
                  Physical Education.
                </p>
              </div>
            </motion.a>
          </div>
        </motion.div>
      </section>

      {/* Closing Section */}
      <section
        className="relative bg-center bg-no-repeat bg-cover py-20 px-6 text-white"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(11, 35, 68, 0.92), rgba(11, 35, 68, 0.92)), url('/assets/other/3.jpg')",
        }}
      >
        <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left Text Content */}
          <motion.div
            className="text-center md:text-left"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                Stay Informed, Stay Inspired
              </h2>
            </div>
            <p className="text-base md:text-lg mb-8 opacity-90">
              Discover the latest updates, achievements, and innovations
              happening at Mandaluyong College of Science and Technology. We
              bring you stories of impact, community, and the future we’re
              building together.
            </p>

            <a
              href="https://web.facebook.com/MandaluyongCST?_rdc=1&_rdr#"
              target="_blank"
              className="inline-flex items-center gap-2 bg-white text-[#0b2344] font-semibold px-6 py-3 rounded-full shadow-md hover:bg-gray-200 transition"
            >
              View All News <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>

          {/* Right Stacked Images */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true }}
          >
            <img
              src="/assets/news/1.jpg"
              alt="MCST News Feature 1"
              className="rounded-xl w-full h-64 object-cover shadow-lg"
            />
            <img
              src="/assets/facilities/2.jpg"
              alt="MCST Facility Highlight"
              className="rounded-xl w-full h-64 object-cover shadow-lg"
            />
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
