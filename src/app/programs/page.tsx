"use client";

import Navbar from "@/comps/Navbar";
import Footer from "@/comps/Footer";
import Link from "next/link";
import {
  Megaphone,
  ServerCog,
  Landmark,
  Sigma,
  Dumbbell,
  Stethoscope,
} from "lucide-react";
import { motion } from "framer-motion";

export default function ProgramsPage() {
  const programs = [
    {
      title: "Bachelor of Arts in Communication",
      description:
        "Develop strong communication skills across various media platforms and prepare for careers in journalism, public relations, broadcasting, and digital media.",
      duration: "4 years",
      strand: "All Strands",
      icon: Megaphone,
      status: "active",
      image: "/assets/courses/b-art-com/1.jpg",
    },
    {
      title: "Bachelor of Science in Information Systems",
      description:
        "Learn to design, implement, and manage information systems that support business operations and decision-making in the digital age.",
      duration: "4 years",
      strand: "STEM, TVL-ICT",
      icon: ServerCog,
      status: "active",
      image: "/assets/courses/bsis/1.jpg",
    },
    {
      title: "Bachelor of Science in Mathematics",
      description:
        "Build a strong foundation in mathematical theory and applications, preparing for careers in education, research, data analysis, and various STEM fields.",
      duration: "4 years",
      strand: "STEM, ABM",
      icon: Sigma,
      status: "active",
      image: "/assets/courses/bs-math/1.jpg",
    },
    {
      title: "Bachelor of Public Administration",
      description:
        "Prepare for leadership roles in government and public service, focusing on policy analysis, public management, and civic engagement.",
      duration: "4 years",
      strand: "All Strands",
      icon: Landmark,
      status: "comingSoon",
    },
    {
      title: "Bachelor of Physical Education",
      description:
        "Develop expertise in physical fitness, sports science, and health education to become effective physical education teachers and fitness professionals.",
      duration: "4 years",
      strand: "All Strands",
      icon: Dumbbell,
      status: "comingSoon",
    },
    {
      title: "Bachelor of Science in Nursing",
      description:
        "Gain comprehensive knowledge and practical skills in nursing, preparing for a rewarding career in healthcare, patient care, and community health services.",
      duration: "4 years",
      strand: "All Strands",
      icon: Stethoscope,
      status: "comingSoon",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen font-sans bg-white overflow-hidden">
      <Navbar />

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative h-[35vh] sm:h-[50vh] md:h-[60vh] lg:h-[85vh] bg-cover bg-center flex items-center justify-center text-white text-center"
        style={{ backgroundImage: "url('/header.jpg')" }}
      ></motion.section>

      {/* Programs Section */}
      <section className="py-20 px-6 bg-gray-50 text-gray-900">
        <div className="max-w-7xl mx-auto text-center mb-14">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Our Featured Programs
          </h2>
          <p className="text-lg md:text-xl opacity-80">
            Discover academic paths tailored for your success.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {programs.map((program, idx) => {
            const Icon = program.icon;
            const isComingSoon = program.status === "comingSoon";

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{
                  scale: 1.05,
                  y: -5,
                  boxShadow: "0 12px 20px rgba(0,0,0,0.2)",
                }}
                className={`relative rounded-2xl overflow-hidden shadow-md border border-gray-200 ${
                  isComingSoon ? "bg-white text-gray-900" : "text-white"
                }`}
                style={{
                  backgroundImage: isComingSoon
                    ? undefined
                    : `linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.6)), url('${program.image}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="relative z-10 p-6">
                  {/* NEW Badge */}
                  {[
                    "Bachelor of Public Administration",
                    "Bachelor of Physical Education",
                    "Bachelor of Science in Nursing",
                  ].includes(program.title) && (
                    <span className="absolute top-4 right-4 bg-red-600 text-white text-xs px-2 py-1 rounded-full">
                      New
                    </span>
                  )}

                  <Icon
                    className={`w-12 h-12 mx-auto mb-4 ${
                      isComingSoon ? "text-green-800" : "text-white"
                    }`}
                  />
                  <h3 className="text-xl font-semibold mb-2">
                    {program.title}
                  </h3>
                  <p
                    className={`mb-4 ${
                      isComingSoon ? "text-gray-700" : "text-gray-100"
                    }`}
                  >
                    {program.description}
                  </p>
                  <p
                    className={`text-sm mb-1 ${
                      isComingSoon ? "text-gray-500" : "text-gray-200"
                    }`}
                  >
                    <strong>Duration:</strong> {program.duration}
                  </p>
                  <p
                    className={`text-sm mb-4 ${
                      isComingSoon ? "text-gray-500" : "text-gray-200"
                    }`}
                  >
                    <strong>Required Strand:</strong> {program.strand}
                  </p>

                  {isComingSoon ? (
                    <button
                      disabled
                      className="bg-gray-300 text-gray-700 px-4 py-2 rounded-full text-sm cursor-not-allowed"
                    >
                      Coming Soon
                    </button>
                  ) : (
                    <Link
                      href={
                        program.title === "Bachelor of Arts in Communication"
                          ? "/programs/BAC"
                          : program.title ===
                            "Bachelor of Science in Information Systems"
                          ? "/programs/BSIS"
                          : program.title ===
                            "Bachelor of Science in Mathematics"
                          ? "/programs/BSMATH"
                          : "#"
                      }
                      passHref
                    >
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm hover:bg-blue-700 transition cursor-pointer">
                        Learn More
                      </button>
                    </Link>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Closing Section */}
      <section
        className="relative bg-center bg-no-repeat bg-cover py-24 px-6 text-white"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(11, 35, 68, 0.85), rgba(11, 35, 68, 0.85)), url('/logo.png')",
        }}
      >
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.h2
            className="text-3xl md:text-5xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            Elevate Your Future With Mandaluyong College of Science and
            Technology
          </motion.h2>

          <motion.p
            className="text-base md:text-lg mb-8 opacity-90"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
            viewport={{ once: true }}
          >
            Whether you&apos;re aiming to innovate, lead, serve, or create—your
            journey starts here. Our programs are designed to not just prepare
            you for a job, but to shape you into a visionary ready to transform
            the world.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true }}
          >
            <a
              href="/admissions"
              className="inline-block bg-white text-[#0b2344] font-semibold px-8 py-3 rounded-full shadow-md hover:bg-gray-200 transition"
            >
              Start Your Journey
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
