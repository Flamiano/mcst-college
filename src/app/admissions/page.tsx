"use client";
import Navbar from "@/comps/Navbar";
import Footer from "@/comps/Footer";
import { motion } from "framer-motion";
import {
  BookOpenCheck,
  BarChart3,
  Settings,
  Globe,
  GraduationCap,
  Users,
  Layers,
  Star,
} from "lucide-react";

export default function AdmissionsPage() {
  const goals = [
    {
      icon: <BookOpenCheck className="text-blue-700 w-6 h-6" />,
      text: "Provide Mandaleño access to quality higher education.",
    },
    {
      icon: <BarChart3 className="text-blue-700 w-6 h-6" />,
      text: "Support optimum advancement in instruction, technology, research, innovation, and resource generation.",
    },
    {
      icon: <Users className="text-blue-700 w-6 h-6" />,
      text: "Collaborate with various educational, technical, and professional stakeholders for genuine public service.",
    },
    {
      icon: <Settings className="text-blue-700 w-6 h-6" />,
      text: "Foster institutional effectiveness and efficiency for continuous improvement and total quality management.",
    },
    {
      icon: <Globe className="text-blue-700 w-6 h-6" />,
      text: "Produce graduates who are locally and internationally competent with a high sense of nationalism.",
    },
  ];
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

      {/* Qualification Section */}
      <section className="w-full py-12 px-4 lg:px-16 flex flex-col lg:flex-row items-center justify-between gap-8">
        {/* Left Content with motion */}
        <motion.div
          className="w-full lg:w-1/2"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Qualifications
          </h2>
          <ul className="list-disc list-inside space-y-4 text-gray-700 text-lg">
            <li>A Certified Resident of Mandaluyong</li>
            <li>
              Academic Excellence with a Minimum 85.00% General Weighted Average
              (GWA)
            </li>
            <li>
              Senior High School Graduates, Ongoing/Graduating Grade 12
              Students, and Graduates of the Old Curriculum
            </li>
            <li>
              Applicants who have taken college units may be considered;
              however, no units taken previously shall be credited except NSTP,
              and TOR shall be validated
            </li>
          </ul>
        </motion.div>

        {/* Right Image with motion */}
        <motion.div
          className="w-full lg:w-1/2"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <img
            src="/assets/campus/2.jpg"
            alt="Campus"
            className="w-full h-full object-cover rounded-2xl shadow-md"
          />
        </motion.div>
      </section>

      {/*Required Strand Section */}
      <section className="w-full py-5 px-4 lg:px-16">
        <div className="max-w-5xl mx-auto">
          {/* Title */}
          <motion.h2
            className="text-3xl font-bold text-gray-800 mb-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Required Strand per Program
          </motion.h2>

          {/* Mobile View: Stacked Cards */}
          <div className="block lg:hidden space-y-4">
            {[
              {
                title: "Bachelor of Science in Mathematics",
                strand: "STEM, ABM",
              },
              {
                title: "Bachelor of Arts in Communication",
                strand: "ALL STRAND",
              },
              {
                title: "Bachelor of Science in Information Systems",
                strand: "STEM, TVL-ICT",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="bg-white shadow-md rounded-xl p-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="font-semibold text-gray-800">{item.title}</h3>
                <p className="text-gray-600">
                  Strand Requirement: {item.strand}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Desktop View: Table Format */}
          <motion.div
            className="hidden lg:block"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <table className="w-full table-auto border-collapse rounded-xl overflow-hidden shadow-md">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="text-left px-6 py-4">Program</th>
                  <th className="text-left px-6 py-4">Strand Requirement</th>
                </tr>
              </thead>
              <tbody className="bg-white text-gray-800">
                <tr className="border-b">
                  <td className="px-6 py-4">
                    Bachelor of Science in Mathematics
                  </td>
                  <td className="px-6 py-4">STEM, ABM</td>
                </tr>
                <tr className="border-b">
                  <td className="px-6 py-4">
                    Bachelor of Arts in Communication
                  </td>
                  <td className="px-6 py-4">ALL STRAND</td>
                </tr>
                <tr>
                  <td className="px-6 py-4">
                    Bachelor of Science in Information Systems
                  </td>
                  <td className="px-6 py-4">STEM, TVL-ICT</td>
                </tr>
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* Admission Section */}
      <section className="w-full py-12 px-4 lg:px-16">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start gap-10">
          {/* Left Content */}
          <motion.div
            className="w-full lg:w-2/3"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Documentary Requirements
            </h2>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
              <li>Completely filled out Application Form</li>
              <li>Form 138 (For ongoing Grade 12 SHS)</li>
              <li>Certificate of Good Moral Character</li>
              <li>PSA Birth Certificate</li>
              <li>
                Proof of Mandaluyong Residence (any ONE of the following):
                <ul className="list-disc list-inside ml-5 mt-1 space-y-1">
                  <li>Voter&apos;s ID of the applicant or their parents</li>
                  <li>
                    Any government-issued ID of the student, parent/s, or legal
                    guardian showing address in Mandaluyong City
                  </li>
                  <li>
                    Proof of billing with Mandaluyong address named after the
                    student or their parent/s or guardian
                  </li>
                </ul>
              </li>
              <li>
                Two (2) completely filled-out Recommendation Forms by former
                teacher/s or the School Principal, in a sealed envelope.
                <br />
                <span className="text-blue-600">
                  Download from:{" "}
                  <a
                    href="https://bit.ly/RecomForm2025"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    https://bit.ly/RecomForm2025
                  </a>
                </span>
              </li>
              <li>
                Original & photocopy of Certificate of Rating (ALS
                Completer/Passer only)
              </li>
              <li>
                Transcript of Records (TOR) with graduation date (For Associate,
                Certificate, Vocational, or Diploma Degree Holder)
              </li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Admission Procedure
            </h2>
            <ol className="list-decimal list-inside text-gray-700 space-y-3 mb-4">
              <li>
                Fill out the pre-registration via Google Form:
                <br />
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSc1wetVpXWkg_4nUZQeWjlHGJ2zDxdXGrNcmJrGj0EXmUtadw/viewform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                >
                  Pre-Register Form
                </a>
                <br />
                <span className="text-sm text-red-600 italic">
                  Note: Failure to take the pre-registration form means invalid
                  application.
                </span>
              </li>
              <li>
                Submit required documents <strong>in person</strong> at the
                Registrar&apos;s Office (Ground Floor, Administrative Building)
                starting <strong>February 17, 2025</strong>
                <br />
                <span className="text-sm text-gray-600">
                  Submission hours: 8:00 AM – 4:00 PM (Mon–Fri)
                </span>
                <br />
                <span className="text-sm text-red-600 italic">
                  Note: Only walk-ins with complete requirements will be
                  accommodated.
                </span>
              </li>
              <li>
                All requirements will be assessed by the Admission Officer. Once
                complete, the student will be scheduled for the Entrance
                Examination.
              </li>
            </ol>
          </motion.div>

          {/* Right Images */}
          <motion.div
            className="w-full lg:w-1/3 flex flex-col gap-6"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <img
              src="/assets/other/5.jpg"
              alt="Admissions Building"
              className="w-full h-auto rounded-2xl shadow-lg object-cover"
            />
            <img
              src="/assets/other/3.jpg"
              alt="Students or Campus"
              className="w-full h-auto rounded-2xl shadow-lg object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Goals Section */}
      <section className="w-full py-12 px-4 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-center text-blue-800 mb-10">
            Goals of Mandaluyong College of Science and Technology
          </h2>

          <div className="space-y-6">
            {goals.map((goal, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 bg-white shadow-md p-5 rounded-xl"
              >
                <div className="flex-shrink-0">{goal.icon}</div>
                <p className="text-gray-700 leading-relaxed">{goal.text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Why Choose MCST */}
      <section className="bg-white py-20 px-4 text-gray-800">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-[#0b2344]">
            Why Choose Mandaluyong College of Science and Technology?
          </h2>
          <p className="mb-12 text-lg max-w-2xl mx-auto">
            Discover what sets MCST apart. We are dedicated to providing
            transformative education, fostering innovation, and building a
            community committed to public service and excellence.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
            {[
              {
                icon: <GraduationCap size={40} className="text-[#0b2344]" />,
                title: "Quality Education",
                desc: "Comprehensive programs designed to prepare students for success.",
              },
              {
                icon: <Layers size={40} className="text-[#0b2344]" />,
                title: "Innovation & Research",
                desc: "Dynamic research culture driving continuous improvement.",
              },
              {
                icon: <Users size={40} className="text-[#0b2344]" />,
                title: "Supportive Community",
                desc: "A caring environment where everyone is empowered to thrive.",
              },
              {
                icon: <Star size={40} className="text-[#0b2344]" />,
                title: "Excellence & Service",
                desc: "Guided by values of integrity, nationalism, and public service.",
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12">
            <a
              href="/apply"
              className="inline-block bg-[#0b2344] text-white font-semibold px-8 py-3 rounded-full shadow-md hover:bg-[#14386c] transition"
            >
              Apply Now
            </a>
          </div>
        </div>
      </section>

      {/* Closing Section */}
      {/* Admissions Closing Section */}
      <section
        className="relative bg-center bg-no-repeat bg-cover py-20 px-6 text-white"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(11, 35, 68, 0.9), rgba(11, 35, 68, 0.9)), url('/logo.png')",
        }}
      >
        <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            className="text-center md:text-left"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              MCST Mandaluyong College of Science and Technology
            </h2>
            <p className="text-base md:text-lg mb-10 opacity-90">
              Begin your journey with an institution dedicated to excellence in
              science, innovation, and inclusive education. At MCST, we nurture
              future-ready leaders and critical thinkers committed to national
              development and global competitiveness.
            </p>
          </motion.div>

          {/* 2x2 Image Grid */}
          <motion.div
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true }}
          >
            <img
              src="/assets/courses/bs-math/3.jpg"
              alt="BS Math 1"
              className="rounded-xl w-full h-48 object-cover"
            />
            <img
              src="/assets/courses/bs-math/1.jpg"
              alt="BS Math 2"
              className="rounded-xl w-full h-48 object-cover"
            />
            <img
              src="/assets/courses/bsis/1.jpg"
              alt="BSIS 1"
              className="rounded-xl w-full h-48 object-cover"
            />
            <img
              src="/assets/courses/bsis/3.jpg"
              alt="BSIS 2"
              className="rounded-xl w-full h-48 object-cover"
            />
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
