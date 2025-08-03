"use client";

import Navbar from "@/comps/Navbar";
import Footer from "@/comps/Footer";
import Image from "next/image";
import { motion } from "framer-motion";

export default function BacInSys() {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-white overflow-hidden">
      <Navbar />

      {/* Hero Section */}
      <section
        className="relative h-[50vh] lg:h-[85vh] bg-cover bg-center flex items-center justify-center text-white text-center"
        style={{ backgroundImage: "url('/assets/facilities/2.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 max-w-4xl px-4"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-blue-400">
            CAMPUS GALLERY
          </h1>
          <p className="text-md md:text-xl">
            Bachelor of Science in Information System
          </p>
        </motion.div>
      </section>

      {/* Gallery */}
      <section className="bg-white w-full py-16 px-4">
        <div className="flex flex-col md:flex-row md:flex-wrap lg:flex-nowrap gap-6 justify-center items-center">
          {/* Left Side */}
          <div className="w-full md:w-2/3 lg:w-1/2 h-[250px] md:h-[400px] lg:h-[700px]">
            <Image
              src="/assets/courses/bsis/1.jpg"
              alt="Image 1"
              className="object-cover w-full h-full rounded-2xl"
              width={800}
              height={1000}
              priority
            />
          </div>

          {/* Right Side */}
          <div className="w-full md:w-1/4 lg:w-[25%] flex flex-col gap-6 h-auto md:h-[400px] lg:h-[700px]">
            <div className="w-full h-[200px] md:h-1/2 lg:h-1/2">
              <Image
                src="/assets/courses/bsis/2.jpg"
                alt="Image 2"
                className="object-cover w-full h-full rounded-2xl"
                width={400}
                height={350}
                priority
              />
            </div>
            <div className="w-full h-[200px] md:h-1/2 lg:h-[340px]">
              <Image
                src="/assets/courses/bsis/3.jpg"
                alt="Image 3"
                className="object-cover w-full h-full rounded-2xl"
                width={400}
                height={350}
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Possible Careers */}
      <section className="bg-gray-900 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-extrabold mb-6">Possible Careers</h2>
          <p className="text-lg text-gray-300 mb-10 max-w-3xl">
            A Bachelor of Science in Information System (BSIS) equips students
            with the skills to analyze, design, and manage information systems
            that solve business problems. This degree opens doors to numerous
            career paths in both IT and business sectors, where technology meets
            organizational strategy.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Career 1 */}
            <div className="bg-gray-50 rounded-2xl shadow p-6 hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Systems Analyst
              </h3>
              <p className="text-gray-600 text-sm">
                Analyze and design technology-based systems that help
                organizations operate more efficiently and effectively.
              </p>
            </div>

            {/* Career 2 */}
            <div className="bg-gray-50 rounded-2xl shadow p-6 hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Business Analyst
              </h3>
              <p className="text-gray-600 text-sm">
                Bridge the gap between IT and business by evaluating business
                needs and recommending technology solutions.
              </p>
            </div>

            {/* Career 3 */}
            <div className="bg-gray-50 rounded-2xl shadow p-6 hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                IT Project Manager
              </h3>
              <p className="text-gray-600 text-sm">
                Plan, execute, and oversee IT projects, ensuring they are
                delivered on time, within scope, and on budget.
              </p>
            </div>

            {/* Career 4 */}
            <div className="bg-gray-50 rounded-2xl shadow p-6 hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Database Administrator
              </h3>
              <p className="text-gray-600 text-sm">
                Design, implement, and maintain databases to ensure data
                availability, integrity, and security for organizations.
              </p>
            </div>

            {/* Career 5 */}
            <div className="bg-gray-50 rounded-2xl shadow p-6 hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Web & Application Developer
              </h3>
              <p className="text-gray-600 text-sm">
                Create, test, and maintain websites or software applications
                tailored to business and user needs.
              </p>
            </div>

            {/* Career 6 */}
            <div className="bg-gray-50 rounded-2xl shadow p-6 hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Information Systems Auditor
              </h3>
              <p className="text-gray-600 text-sm">
                Evaluate and ensure the integrity, confidentiality, and
                reliability of an organization’s IT systems and processes.
              </p>
            </div>
          </div>

          <p className="text-lg text-gray-300 mt-12 max-w-full text-center">
            Whether your goal is to lead tech projects, optimize business
            processes, or manage digital systems — a BS in Information System
            empowers you to innovate, streamline operations, and drive digital
            transformation in any industry.
          </p>
        </div>
      </section>

      {/* Course Curriculum */}
      {/* 1st Year */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
        className="bg-white w-full py-10 px-4"
      >
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-3xl font-bold text-gray-800 mb-8"
          >
            Course Curriculum
          </motion.h2>

          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-2xl font-semibold text-gray-700 mb-6"
          >
            First Year
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* First Semester */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-gray-700 mb-3">
                First Semester
              </h4>
              <div className="overflow-x-auto rounded-lg shadow">
                <table className="min-w-full text-left border border-gray-300 text-sm">
                  <thead className="bg-gray-100 text-gray-800">
                    <tr>
                      <th className="px-4 py-2 border-b">COURSE CODE</th>
                      <th className="px-4 py-2 border-b">DESCRIPTIVE TITLE</th>
                      <th className="px-2 py-2 border-b text-center">
                        HOURS LEC
                      </th>
                      <th className="px-2 py-2 border-b text-center">
                        HOURS LAB
                      </th>
                      <th className="px-2 py-2 border-b text-center">UNITS</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    {[
                      ["PURPCOM", "Purposive Communication", 3, "", 3],
                      ["UNDERSE", "Understanding the Self", 3, "", 3],
                      ["PHILHIS", "Readings in Philippine History", 3, "", 3],
                      ["MANDCUL", "Mandaluyong Culture & History", 1, "", 1],
                      ["GEMMW", "Math in the Modern World", 3, "", 3],
                      ["PE101PF", "PATH-FIT 1", 2, "", 2],
                      [
                        "NSTP 1",
                        "National Service Training Program 1",
                        3,
                        "",
                        3,
                      ],
                      ["CCIS111", "Introduction to Computing", 2, 3, 3],
                      ["CCIS112", "Computer Programming 1", 2, 3, 3],
                    ].map(([code, title, lec, lab, units], idx) => (
                      <tr key={idx} className="border-t">
                        <td className="px-4 py-2">{code}</td>
                        <td className="px-4 py-2">{title}</td>
                        <td className="px-2 py-2 text-center">{lec}</td>
                        <td className="px-2 py-2 text-center">{lab}</td>
                        <td className="px-2 py-2 text-center">{units}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 font-semibold">
                      <td colSpan={4} className="px-4 py-2 text-right">
                        TOTAL
                      </td>
                      <td className="px-2 py-2 text-center">23</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>

            {/* Second Semester */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-gray-700 mb-3">
                Second Semester
              </h4>
              <div className="overflow-x-auto rounded-lg shadow">
                <table className="min-w-full text-left border border-gray-300 text-sm">
                  <thead className="bg-gray-100 text-gray-800">
                    <tr>
                      <th className="px-4 py-2 border-b">COURSE CODE</th>
                      <th className="px-4 py-2 border-b">DESCRIPTIVE TITLE</th>
                      <th className="px-2 py-2 border-b text-center">
                        HOURS LEC
                      </th>
                      <th className="px-2 py-2 border-b text-center">
                        HOURS LAB
                      </th>
                      <th className="px-2 py-2 border-b text-center">UNITS</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    {[
                      ["ARTAPRE", "Art Appreciation", 3, "", 3],
                      ["NATSCI1", "Natural Science 1", 3, "", 3],
                      ["SCITSOC", "Science, Technology, and Society", 3, "", 3],
                      ["ETHICS", "Ethics", 3, "", 3],
                      [
                        "NSTP 2",
                        "National Service Training Program 2",
                        3,
                        "",
                        3,
                      ],
                      ["PETWODA", "PATHFIT 2", 2, "", 2],
                      ["CCIS121", "Computer Programming 2", 2, 3, 3],
                      [
                        "PCIS122",
                        "Fundamentals of Information Systems",
                        3,
                        "",
                        3,
                      ],
                    ].map(([code, title, lec, lab, units], idx) => (
                      <tr key={idx} className="border-t">
                        <td className="px-4 py-2">{code}</td>
                        <td className="px-4 py-2">{title}</td>
                        <td className="px-2 py-2 text-center">{lec}</td>
                        <td className="px-2 py-2 text-center">{lab}</td>
                        <td className="px-2 py-2 text-center">{units}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 font-semibold">
                      <td colSpan={4} className="px-4 py-2 text-right">
                        TOTAL
                      </td>
                      <td className="px-2 py-2 text-center">23</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/*2nd Year */}
      <section className="bg-white w-full py-5 px-4">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl font-semibold text-gray-700 mb-6">
            Second Year
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* First Semester */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-gray-700 mb-3">
                First Semester
              </h4>
              <div className="overflow-x-auto rounded-lg shadow">
                <table className="min-w-full text-left border border-gray-300">
                  <thead className="bg-gray-100 text-gray-800">
                    <tr>
                      <th className="px-4 py-2 border-b">COURSE CODE</th>
                      <th className="px-4 py-2 border-b">DESCRIPTIVE TITLE</th>
                      <th className="px-4 py-2 border-b">HOURS LEC</th>
                      <th className="px-4 py-2 border-b">HOURS LAB</th>
                      <th className="px-4 py-2 border-b">UNITS</th>
                      <th className="px-4 py-2 border-b">PRE-REQUISITES</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    {[
                      ["ARTHUMS", "Art and Humanities", 3, "", 3, ""],
                      ["NATSCI2", "Natural Science 2", 3, "", 3, ""],
                      [
                        "KOMFIL",
                        "Kontekswalisadong Komunikasyon sa Filipino",
                        3,
                        "",
                        3,
                        "",
                      ],
                      ["PANITIK", "Panitikang Panlipunan", 3, "", 3, ""],
                      ["GENSOC", "Gender and Society", 3, "", 3, ""],
                      ["PETRIIS", "PATHFIT3", 2, "", 2, "PE2"],
                      [
                        "PCIS212",
                        "Professional Issues in Information Systems",
                        3,
                        "",
                        3,
                        "PCIS122",
                      ],
                      [
                        "PCIS213",
                        "Fundamentals of Database Systems",
                        2,
                        3,
                        3,
                        "PCIS122",
                      ],
                      [
                        "CCIS211",
                        "Data Structures and Algorithms",
                        2,
                        3,
                        3,
                        "CCIS121",
                      ],
                    ].map(([code, title, lec, lab, units, prereq], idx) => (
                      <tr key={idx} className="border-t">
                        <td className="px-4 py-2">{code}</td>
                        <td className="px-4 py-2">{title}</td>
                        <td className="px-4 py-2 text-center">{lec}</td>
                        <td className="px-4 py-2 text-center">{lab}</td>
                        <td className="px-4 py-2 text-center">{units}</td>
                        <td className="px-4 py-2">{prereq}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 font-semibold">
                      <td colSpan={4} className="px-4 py-2">
                        TOTAL UNIT(S)
                      </td>
                      <td className="px-4 py-2 text-center">26.0</td>
                      <td></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>

            {/* Second Semester */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-gray-700 mb-3">
                Second Semester
              </h4>
              <div className="overflow-x-auto rounded-lg shadow">
                <table className="min-w-full text-left border border-gray-300">
                  <thead className="bg-gray-100 text-gray-800">
                    <tr>
                      <th className="px-4 py-2 border-b">COURSE CODE</th>
                      <th className="px-4 py-2 border-b">DESCRIPTIVE TITLE</th>
                      <th className="px-4 py-2 border-b">HOURS LEC</th>
                      <th className="px-4 py-2 border-b">HOURS LAB</th>
                      <th className="px-4 py-2 border-b">UNITS</th>
                      <th className="px-4 py-2 border-b">PRE-REQUISITES</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    {[
                      ["TECHENG", "Technical English", 3, "", 3, ""],
                      ["RIZALLLW", "Life and Works of Rizal", 3, "", 3, ""],
                      ["CONTWOR", "Contemporary World", 3, "", 3, ""],
                      ["ELMSTAT", "Elementary Statistics", 3, "", 3, ""],
                      ["PEFORTS", "PATHFIT4", 2, "", 2, "PE3"],
                      [
                        "PCIS223",
                        "Organization and Management Concepts",
                        3,
                        "",
                        3,
                        "PCIS122",
                      ],
                      [
                        "PCIS222",
                        "System Analysis and Design",
                        3,
                        "",
                        3,
                        "PCIS213",
                      ],
                      ["CCIS221", "Information Management", 2, 3, 3, "PCIS213"],
                    ].map(([code, title, lec, lab, units, prereq], idx) => (
                      <tr key={idx} className="border-t">
                        <td className="px-4 py-2">{code}</td>
                        <td className="px-4 py-2">{title}</td>
                        <td className="px-4 py-2 text-center">{lec}</td>
                        <td className="px-4 py-2 text-center">{lab}</td>
                        <td className="px-4 py-2 text-center">{units}</td>
                        <td className="px-4 py-2">{prereq}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 font-semibold">
                      <td colSpan={4} className="px-4 py-2">
                        TOTAL UNIT(S)
                      </td>
                      <td className="px-4 py-2 text-center">23.0</td>
                      <td></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Third Year */}
      <section className="bg-white w-full py-5 px-4">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl font-semibold text-gray-700 mb-6">
            Third Year
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* First Semester */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-gray-700 mb-3">
                First Semester
              </h4>
              <div className="overflow-x-auto rounded-lg shadow">
                <table className="min-w-full text-left border border-gray-300">
                  <thead className="bg-gray-100 text-gray-800">
                    <tr>
                      <th className="px-4 py-2 border-b">COURSE CODE</th>
                      <th className="px-4 py-2 border-b">DESCRIPTIVE TITLE</th>
                      <th className="px-4 py-2 border-b">HOURS LEC</th>
                      <th className="px-4 py-2 border-b">HOURS LAB</th>
                      <th className="px-4 py-2 border-b">UNITS</th>
                      <th className="px-4 py-2 border-b">PRE-REQUISITES</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    {[
                      ["ENGWORK", "English in the Workplace", 3, "", 3, ""],
                      [
                        "Professional Elective 1",
                        "Professional Elective 1",
                        2,
                        3,
                        3,
                        "3rd Year Standing",
                      ],
                      [
                        "Professional Elective 2",
                        "Professional Elective 2",
                        2,
                        3,
                        3,
                        "3rd Year Standing",
                      ],
                      [
                        "PCIS314",
                        "Quantitative Methods",
                        3,
                        "",
                        3,
                        "3rd Year Standing",
                      ],
                      [
                        "PCIS313",
                        "Business Process Management",
                        3,
                        "",
                        3,
                        "PCIS223",
                      ],
                      [
                        "PCIS312",
                        "IT Infrastructure and Network Technologies",
                        2,
                        3,
                        3,
                        "",
                      ],
                      [
                        "CCIS311",
                        "Application Development and Emerging Technologies",
                        2,
                        3,
                        3,
                        "CCIS211",
                      ],
                    ].map(([code, title, lec, lab, units, prereq], idx) => (
                      <tr key={idx} className="border-t">
                        <td className="px-4 py-2">{code}</td>
                        <td className="px-4 py-2">{title}</td>
                        <td className="px-4 py-2 text-center">{lec}</td>
                        <td className="px-4 py-2 text-center">{lab}</td>
                        <td className="px-4 py-2 text-center">{units}</td>
                        <td className="px-4 py-2">{prereq}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 font-semibold">
                      <td colSpan={4} className="px-4 py-2">
                        TOTAL UNIT(S)
                      </td>
                      <td className="px-4 py-2 text-center">22.0</td>
                      <td></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>

            {/* Second Semester */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-gray-700 mb-3">
                Second Semester
              </h4>
              <div className="overflow-x-auto rounded-lg shadow">
                <table className="min-w-full text-left border border-gray-300">
                  <thead className="bg-gray-100 text-gray-800">
                    <tr>
                      <th className="px-4 py-2 border-b">COURSE CODE</th>
                      <th className="px-4 py-2 border-b">DESCRIPTIVE TITLE</th>
                      <th className="px-4 py-2 border-b">HOURS LEC</th>
                      <th className="px-4 py-2 border-b">HOURS LAB</th>
                      <th className="px-4 py-2 border-b">UNITS</th>
                      <th className="px-4 py-2 border-b">PRE-REQUISITES</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    {[
                      ["PCIS323", "Financial Management", 2, 3, 3, "PCIS313"],
                      [
                        "Professional Elective 3",
                        "Professional Elective 3",
                        2,
                        3,
                        3,
                        "3rd Year Standing",
                      ],
                      ["PCIS322", "Project Management", 2, 3, 3, "PCIS312"],
                      [
                        "PCIS321",
                        "Enterprise Architecture",
                        3,
                        "",
                        3,
                        "PCIS312, PCIS213",
                      ],
                      [
                        "PCIS324",
                        "Evaluation of Business Performance",
                        3,
                        "",
                        3,
                        "PCIS313",
                      ],
                      [
                        "PCIS325",
                        "Capstone Project 1",
                        3,
                        "",
                        3,
                        "PCIS222, PCIS313",
                      ],
                    ].map(([code, title, lec, lab, units, prereq], idx) => (
                      <tr key={idx} className="border-t">
                        <td className="px-4 py-2">{code}</td>
                        <td className="px-4 py-2">{title}</td>
                        <td className="px-4 py-2 text-center">{lec}</td>
                        <td className="px-4 py-2 text-center">{lab}</td>
                        <td className="px-4 py-2 text-center">{units}</td>
                        <td className="px-4 py-2">{prereq}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 font-semibold">
                      <td colSpan={4} className="px-4 py-2">
                        TOTAL UNIT(S)
                      </td>
                      <td className="px-4 py-2 text-center">18.0</td>
                      <td></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Fourth Year */}
      <section className="bg-white w-full py-5 px-4">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl font-semibold text-gray-700 mb-6">
            Fourth Year
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* First Semester */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-gray-700 mb-3">
                First Semester
              </h4>
              <div className="overflow-x-auto rounded-lg shadow">
                <table className="min-w-full text-left border border-gray-300">
                  <thead className="bg-gray-100 text-gray-800">
                    <tr>
                      <th className="px-4 py-2 border-b">COURSE CODE</th>
                      <th className="px-4 py-2 border-b">DESCRIPTIVE TITLE</th>
                      <th className="px-4 py-2 border-b">HOURS LEC</th>
                      <th className="px-4 py-2 border-b">HOURS LAB</th>
                      <th className="px-4 py-2 border-b">UNITS</th>
                      <th className="px-4 py-2 border-b">PRE-REQUISITES</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    {[
                      ["PEEDIPC1", "Peace Education", 1.5, "", "(1.5)", ""],
                      [
                        "PEEDIPC2",
                        "Indigenous Peoples' and Culture",
                        1.5,
                        "",
                        "(1.5)",
                        "",
                      ],
                      [
                        "Professional Elective 4",
                        "Professional Elective 4",
                        2,
                        3,
                        3,
                        "4th Year Standing",
                      ],
                      [
                        "PCIS411",
                        "IS Strategy, Management Concepts",
                        3,
                        "",
                        3,
                        "PCIS322",
                      ],
                      ["PCIS412", "Capstone Project 2", 3, "", 3, "PCIS325"],
                    ].map(([code, title, lec, lab, units, prereq], idx) => (
                      <tr key={idx} className="border-t">
                        <td className="px-4 py-2">{code}</td>
                        <td className="px-4 py-2">{title}</td>
                        <td className="px-4 py-2 text-center">{lec}</td>
                        <td className="px-4 py-2 text-center">{lab}</td>
                        <td className="px-4 py-2 text-center">{units}</td>
                        <td className="px-4 py-2">{prereq}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 font-semibold">
                      <td colSpan={4} className="px-4 py-2">
                        TOTAL UNIT(S)
                      </td>
                      <td className="px-4 py-2 text-center">12.0</td>
                      <td></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>

            {/* Second Semester */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-gray-700 mb-3">
                Second Semester
              </h4>
              <div className="overflow-x-auto rounded-lg shadow">
                <table className="min-w-full text-left border border-gray-300">
                  <thead className="bg-gray-100 text-gray-800">
                    <tr>
                      <th className="px-4 py-2 border-b">COURSE CODE</th>
                      <th className="px-4 py-2 border-b">DESCRIPTIVE TITLE</th>
                      <th className="px-4 py-2 border-b">HOURS LEC</th>
                      <th className="px-4 py-2 border-b">HOURS LAB</th>
                      <th className="px-4 py-2 border-b">UNITS</th>
                      <th className="px-4 py-2 border-b">PRE-REQUISITES</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    {[
                      [
                        "PCIS421",
                        "Practicum for Information Systems",
                        "",
                        486,
                        6,
                        "4th Year Standing",
                      ],
                    ].map(([code, title, lec, lab, units, prereq], idx) => (
                      <tr key={idx} className="border-t">
                        <td className="px-4 py-2">{code}</td>
                        <td className="px-4 py-2">{title}</td>
                        <td className="px-4 py-2 text-center">{lec}</td>
                        <td className="px-4 py-2 text-center">{lab}</td>
                        <td className="px-4 py-2 text-center">{units}</td>
                        <td className="px-4 py-2">{prereq}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 font-semibold">
                      <td colSpan={4} className="px-4 py-2">
                        TOTAL UNIT(S)
                      </td>
                      <td className="px-4 py-2 text-center">6.0</td>
                      <td></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Academic Units Summary and Professional Electives */}
      <section className="bg-white w-full py-6 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Animated Academic Units Summary */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h3 className="text-2xl font-semibold text-gray-700 mb-4">
              Total Academic Units Summary
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white shadow rounded-lg p-5 text-center">
                <p className="text-gray-500 text-sm">TOTAL ACADEMIC UNITS</p>
                <p className="text-2xl font-bold text-blue-600">153</p>
              </div>
              <div className="bg-white shadow rounded-lg p-5 text-center">
                <p className="text-gray-500 text-sm">LECTURE UNITS</p>
                <p className="text-2xl font-bold text-green-600">139</p>
              </div>
              <div className="bg-white shadow rounded-lg p-5 text-center">
                <p className="text-gray-500 text-sm">LABORATORY UNITS</p>
                <p className="text-2xl font-bold text-indigo-600">14</p>
              </div>
            </div>
          </motion.div>

          {/* Animated Professional Electives */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-gray-700 mb-4">
              Professional Electives
            </h3>
            <div className="overflow-x-auto rounded-lg shadow">
              <table className="min-w-full text-left border border-gray-300 bg-white">
                <thead className="bg-gray-100 text-gray-800">
                  <tr>
                    <th className="px-4 py-2 border-b">COURSE CODE</th>
                    <th className="px-4 py-2 border-b">COURSE TITLE</th>
                    <th className="px-4 py-2 border-b text-center">UNITS</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700">
                  {[
                    ["PEIS001", "Human Computer Interaction", 3],
                    ["PEIS002", "IT Audits and Control", 3],
                    ["PEIS003", "Customer Relation Management", 3],
                    ["PEIS004", "Business Intelligence", 3],
                    ["PEIS005", "Data Warehousing", 3],
                    ["PEIS006", "Data Mining", 3],
                  ].map(([code, title, units], idx) => (
                    <tr key={idx} className="border-t">
                      <td className="px-4 py-2">{code}</td>
                      <td className="px-4 py-2">{title}</td>
                      <td className="px-4 py-2 text-center">{units}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
