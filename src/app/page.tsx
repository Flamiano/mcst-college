"use client";

import { useEffect, useState } from "react";
import Footer from "@/comps/Footer";
import Navbar from "@/comps/Navbar";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Layers, Star, GraduationCap, Users } from "lucide-react";

export default function Home() {
  const images = [
    "/assets/courses/carousel/nursing.jpg",
    "/assets/courses/carousel/pe.jpg",
    "/assets/courses/carousel/pubad.jpg",
  ];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000); // 5 seconds

    return () => clearInterval(interval);
  }, []);
  return (
    <div className="flex flex-col min-h-screen font-sans bg-black overflow-hidden">
      <Navbar />

      {/* Hero Section */}
      <main className="relative flex-1">
        {/* Background Image with Dark Overlay */}
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: "url('/assets/campus/1.jpg')",
            }}
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 flex items-center justify-center min-h-screen px-4 text-white pt-20"
        >
          <div className="max-w-7xl w-full text-left">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 1 }}
              className="text-xl sm:text-5xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-6"
            >
              Shaping Tomorrow’s Innovators at <br />
              <span className="text-blue-400">
                Mandaluyong College of Science and Technology
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 1 }}
              className="text-sm sm:text-xl md:text-xl lg:text-[1.4rem] leading-relaxed max-w-3xl md:max-w-4xl mb-10 mx-auto md:mx-0"
            >
              Discover a future built on innovation and excellence. Our programs
              in Information Systems, Mathematics, Communication, Public
              Administration, and Physical Education equip students with the
              skills and mindset to thrive in a technology-driven world.
            </motion.p>

            {/* Mobile Call-to-Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 1 }}
            >
              <div className="flex flex-row gap-3 justify-center md:hidden">
                <Link
                  href="/apply"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 sm:px-6 sm:py-3 rounded-md text-sm sm:text-base text-center transition duration-300"
                >
                  Apply
                </Link>
                <Link
                  href="/programs"
                  className="flex-1 border border-white hover:bg-white hover:text-black text-white font-semibold px-4 py-2 sm:px-6 sm:py-3 rounded-md text-sm sm:text-base text-center transition duration-300"
                >
                  Explore
                </Link>
              </div>
            </motion.div>
            {/* Tablet-Desktop Call-to-Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 1 }}
            >
              <div className="hidden md:flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link
                  href="/apply"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-md text-lg transition duration-300 text-center"
                >
                  Apply Now
                </Link>
                <Link
                  href="/programs"
                  className="border border-white hover:bg-white hover:text-black text-white font-semibold px-6 py-3 rounded-md text-lg transition duration-300 text-center"
                >
                  Explore Programs
                </Link>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </main>

      {/* Stat Section */}
      <section className="bg-gray-100 py-20 px-4">
        <div className="max-w-screen-xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0b2344] text-center mb-12"
          >
            Our Commitment to Academic Excellence
          </motion.h2>

          <div className="grid grid-cols-2 gap-6 sm:flex sm:justify-between text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-4 sm:p-6 rounded-2xl shadow hover:shadow-md transition w-full"
            >
              <Users className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 mx-auto mb-3" />
              <h2 className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1">
                420+
              </h2>
              <p className="text-gray-700 text-sm sm:text-base font-medium">
                Students Enrolled
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white p-4 sm:p-6 rounded-2xl shadow hover:shadow-md transition w-full"
            >
              <GraduationCap className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 mx-auto mb-3" />
              <h2 className="text-2xl sm:text-3xl font-bold text-green-600 mb-1">
                20+
              </h2>
              <p className="text-gray-700 text-sm sm:text-base font-medium">
                Faculty Members
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-4 sm:p-6 rounded-2xl shadow hover:shadow-md transition w-full"
            >
              <Layers className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600 mx-auto mb-3" />
              <h2 className="text-2xl sm:text-3xl font-bold text-purple-600 mb-1">
                5
              </h2>
              <p className="text-gray-700 text-sm sm:text-base font-medium">
                Degree Programs
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white p-4 sm:p-6 rounded-2xl shadow hover:shadow-md transition w-full"
            >
              <Star className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-500 mx-auto mb-3" />
              <h2 className="text-2xl sm:text-3xl font-bold text-yellow-500 mb-1">
                100%
              </h2>
              <p className="text-gray-700 text-sm sm:text-base font-medium">
                Commitment to Excellence
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section
        className="w-full bg-cover bg-center bg-no-repeat py-12 sm:py-20 px-6 text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/assets/campus/2.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex items-center justify-center"
        >
          <div className="max-w-screen-md p-4 sm:p-8 rounded-xl text-center">
            <h2 className="text-2xl sm:text-4xl font-bold mb-4 text-blue-400">
              Core Values That Drive Excellence at Mandaluyong College of
              Science and Technology
            </h2>
            <p className="text-white/90 text-base sm:text-lg">
              At MCST, we are committed to genuine public service and fostering
              care within our community. Our core values of{" "}
              <strong>discipline</strong>, <strong>action over words</strong>,
              <strong> nationalism</strong>, and <strong>excellence</strong>{" "}
              guide us in shaping responsible and innovative leaders.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Quality Education & Innovation Section */}
      <section className="w-full bg-white py-20 px-6 text-black">
        <motion.div
          className="max-w-screen-xl mx-auto text-center mb-12"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Our Commitment to Quality Education and Innovation
          </h2>
          <p className="text-gray-700 text-lg max-w-3xl mx-auto">
            At Mandaluyong College of Science and Technology, we strive to
            provide accessible, high-quality education that empowers our
            students. Our dedication to advancing instruction and research
            ensures that we remain at the forefront of academic excellence.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-screen-xl mx-auto">
          {/* Card 1 */}
          <motion.div
            className="border border-gray-200 rounded-xl p-6 shadow-sm text-center flex flex-col items-center"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-blue-100 text-blue-600 p-4 rounded-full mb-4">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M8 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 className="font-semibold text-xl mb-2">
              Collaborating for a Brighter Future
            </h3>
            <p className="text-gray-600">
              We actively collaborate with stakeholders to enhance educational
              outcomes.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            className="border border-gray-200 rounded-xl p-6 shadow-sm text-center flex flex-col items-center"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="bg-green-100 text-green-600 p-4 rounded-full mb-4">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 8v4l3 3M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 className="font-semibold text-xl mb-2">
              Continuous Improvement in Education
            </h3>
            <p className="text-gray-600">
              Our focus on continuous improvement drives us to innovate and
              adapt.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            className="border border-gray-200 rounded-xl p-6 shadow-sm text-center flex flex-col items-center sm:col-span-2 lg:col-span-1"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div className="bg-yellow-100 text-yellow-600 p-4 rounded-full mb-4">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h7l2 2h5a2 2 0 012 2v12a2 2 0 01-2 2z"></path>
              </svg>
            </div>
            <h3 className="font-semibold text-xl mb-2">
              Fostering Excellence in Research and Instruction
            </h3>
            <p className="text-gray-600">
              We prioritize research initiatives that contribute to societal
              development.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Carousel Section */}
      <section className="w-full h-[30vh] sm:h-[40vh] md:h-[60vh] lg:h-screen relative overflow-hidden">
        {/* Image Slides */}
        {images.map((src, index) => (
          <Image
            key={index}
            src={src}
            alt={`Slide ${index + 1}`}
            fill
            sizes="100vw"
            priority
            className={`absolute object-cover transition-opacity duration-1000 ${
              index === current ? "opacity-100 z-10" : "opacity-0"
            }`}
          />
        ))}

        {/* Progress Dots */}
        <div className="absolute bottom-4 w-full flex justify-center gap-2 z-20">
          {images.map((_, i) => (
            <div
              key={i}
              className={`h-2 w-2 rounded-full ${
                i === current ? "bg-white" : "bg-white/40"
              }`}
            ></div>
          ))}
        </div>
      </section>

      {/* Closing Section */}
      <section
        className="relative bg-center bg-no-repeat bg-cover py-32 px-6 text-white"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(11, 35, 68, 0.85), rgba(11, 35, 68, 0.85)), url('/logo.png')",
        }}
      >
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
            Ready to Shape Your Future?
          </h2>
          <p className="text-white/90 text-lg leading-relaxed">
            Join a vibrant academic community where leadership, innovation, and
            excellence thrive. Whether you&apos;re just beginning or advancing
            your path, we&apos;re here to empower your journey.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
