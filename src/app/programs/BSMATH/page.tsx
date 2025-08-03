"use client";

import Navbar from "@/comps/Navbar";
import Footer from "@/comps/Footer";
import Image from "next/image";
import { motion } from "framer-motion";

export default function BsMath() {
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
            Bachelor of Science in Mathematics
          </p>
        </motion.div>
      </section>

      {/* Gallery */}
      <section className="bg-white w-full py-16 px-4">
        <div className="flex flex-col md:flex-row md:flex-wrap lg:flex-nowrap gap-6 justify-center items-center">
          {/* Left Side */}
          <div className="w-full md:w-2/3 lg:w-1/2 h-[250px] md:h-[400px] lg:h-[700px]">
            <Image
              src="/assets/courses/bs-math/1.jpg"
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
                src="/assets/courses/bs-math/2.jpg"
                alt="Image 2"
                className="object-cover w-full h-full rounded-2xl"
                width={400}
                height={350}
                priority
              />
            </div>
            <div className="w-full h-[200px] md:h-1/2 lg:h-[340px]">
              <Image
                src="/assets/courses/bs-math/3.jpg"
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
            A Bachelor of Science in Mathematics provides a solid foundation in
            analytical thinking, problem-solving, and quantitative reasoning.
            Graduates are equipped for a wide range of careers in science,
            technology, business, education, and government where mathematical
            expertise is essential.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Career 1 */}
            <div className="bg-gray-50 rounded-2xl shadow p-6 hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Data Analyst
              </h3>
              <p className="text-gray-600 text-sm">
                Collect, process, and analyze data to help organizations make
                informed business decisions using statistical and mathematical
                methods.
              </p>
            </div>

            {/* Career 2 */}
            <div className="bg-gray-50 rounded-2xl shadow p-6 hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Statistician
              </h3>
              <p className="text-gray-600 text-sm">
                Design surveys, experiments, and interpret data to solve
                problems in fields such as healthcare, economics, and social
                sciences.
              </p>
            </div>

            {/* Career 3 */}
            <div className="bg-gray-50 rounded-2xl shadow p-6 hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Actuarial Analyst
              </h3>
              <p className="text-gray-600 text-sm">
                Assess financial risks using mathematics, statistics, and
                financial theory to advise businesses, especially in insurance
                and pensions.
              </p>
            </div>

            {/* Career 4 */}
            <div className="bg-gray-50 rounded-2xl shadow p-6 hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Research Scientist / Mathematician
              </h3>
              <p className="text-gray-600 text-sm">
                Work in theoretical or applied research solving complex
                mathematical problems across industries or academic
                institutions.
              </p>
            </div>

            {/* Career 5 */}
            <div className="bg-gray-50 rounded-2xl shadow p-6 hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Software Developer
              </h3>
              <p className="text-gray-600 text-sm">
                Use logical and mathematical thinking to design, develop, and
                optimize algorithms and software applications.
              </p>
            </div>

            {/* Career 6 */}
            <div className="bg-gray-50 rounded-2xl shadow p-6 hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Mathematics Educator
              </h3>
              <p className="text-gray-600 text-sm">
                Teach and inspire students in high schools or colleges while
                fostering critical thinking and problem-solving skills in the
                next generation.
              </p>
            </div>
          </div>

          <p className="text-lg text-gray-300 mt-12 max-w-full text-center">
            Whether your passion lies in analyzing data, modeling risks, solving
            abstract problems, or educating others — a BS in Mathematics
            empowers you to think critically, solve complex challenges, and
            thrive in a data-driven world.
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
                <table className="min-w-full text-left border border-gray-300">
                  <thead className="bg-gray-100 text-gray-800">
                    <tr>
                      <th className="px-4 py-2 border-b">COURSE CODE</th>
                      <th className="px-4 py-2 border-b">COURSE TITLE</th>
                      <th className="px-4 py-2 border-b">UNITS</th>
                      <th className="px-4 py-2 border-b">PRE-REQ</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    {[
                      ["PREC111", "Pre-Calculus", 3, ""],
                      ["PMAT111", "Fundamentals of Computing 1", 3, ""],
                      ["IRMC111", "Mandaluyong Culture and History", 1, ""],
                      ["GEMT111", "Mathematics in the Modern World", 3, ""],
                      ["GELE111", "Purposive Communication", 3, ""],
                      ["GEPH111", "Readings in Philippine History", 3, ""],
                      ["GESS111", "Understanding the Self", 3, ""],
                      [
                        "PEHF111",
                        "PATHFIT 1: Movement Competency Training",
                        2,
                        "",
                      ],
                      ["NSTP111", "Civic Welfare Training Service 1", 3, ""],
                    ].map(([code, title, units, prereq], idx) => (
                      <tr key={idx} className="border-t">
                        <td className="px-4 py-2">{code}</td>
                        <td className="px-4 py-2">{title}</td>
                        <td className="px-4 py-2">{units}</td>
                        <td className="px-4 py-2">{prereq}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 font-semibold">
                      <td colSpan={3} className="px-4 py-2">
                        TOTAL
                      </td>
                      <td className="px-4 py-2">24</td>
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
                <table className="min-w-full text-left border border-gray-300">
                  <thead className="bg-gray-100 text-gray-800">
                    <tr>
                      <th className="px-4 py-2 border-b">COURSE CODE</th>
                      <th className="px-4 py-2 border-b">COURSE TITLE</th>
                      <th className="px-4 py-2 border-b">UNITS</th>
                      <th className="px-4 py-2 border-b">PRE-REQ</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    {[
                      ["PMAT123", "Calculus I", 4, "PREC111"],
                      ["PMAT124", "Fundamental Concepts of Math", 3, "PREC111"],
                      ["MATH ELECTIVE 1", "Math Elective 1", 3, ""],
                      ["PMAT125", "Set Theory", 3, ""],
                      ["NMFC121", "General Chemistry", 3, ""],
                      ["GEST121", "Science, Technology and Society", 3, ""],
                      [
                        "PEHF122",
                        "PATHFIT 2: Exercise-Based Fitness Activity",
                        2,
                        "PEHF111",
                      ],
                      [
                        "NSTP122",
                        "Civic Welfare Training Service 2",
                        3,
                        "NSTP111",
                      ],
                    ].map(([code, title, units, prereq], idx) => (
                      <tr key={idx} className="border-t">
                        <td className="px-4 py-2">{code}</td>
                        <td className="px-4 py-2">{title}</td>
                        <td className="px-4 py-2">{units}</td>
                        <td className="px-4 py-2">{prereq}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 font-semibold">
                      <td colSpan={3} className="px-4 py-2">
                        TOTAL
                      </td>
                      <td className="px-4 py-2">24</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* 2nd Year */}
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
                      <th className="px-4 py-2 border-b">COURSE TITLE</th>
                      <th className="px-4 py-2 border-b">No. of Units</th>
                      <th className="px-4 py-2 border-b">Pre-requisite</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    {[
                      ["PMAT211", "Calculus II", 4, "PMAT123"],
                      ["PMAT212", "Abstract Algebra I", 3, "PMAT124"],
                      ["NMFC211", "General Physics 1", 3, "PMAT124/PMAT123"],
                      ["NMFC211L", "General Physics 1L", 1, "PMAT124/PMAT123"],
                      ["NMFC212", "Theory of Interest", 3, ""],
                      ["PMAT213", "Statistical Theory", 3, "PMAT124"],
                      ["GEHH002", "Art Appreciation", 3, ""],
                      ["PEHF213", "PATHFIT 3: Dance", 2, "PEHF122"],
                    ].map(([code, title, units, prereq], idx) => (
                      <tr key={idx} className="border-t">
                        <td className="px-4 py-2">{code}</td>
                        <td className="px-4 py-2">{title}</td>
                        <td className="px-4 py-2">{units}</td>
                        <td className="px-4 py-2">{prereq}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 font-semibold">
                      <td colSpan={2} className="px-4 py-2">
                        TOTAL NUMBER OF UNITS
                      </td>
                      <td colSpan={2} className="px-4 py-2">
                        22
                      </td>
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
                      <th className="px-4 py-2 border-b">COURSE TITLE</th>
                      <th className="px-4 py-2 border-b">No. of Units</th>
                      <th className="px-4 py-2 border-b">Pre-requisite</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    {[
                      ["PMAT223", "Calculus III", 4, "PMAT211"],
                      ["PMAT224", "Linear Algebra", 3, "PMAT212"],
                      ["PMAT225", "Probability", 3, ""],
                      ["MATH ELECTIVE 2", "Math Elective 2", 3, ""],
                      ["GEHH003", "Ethics", 3, ""],
                      ["GESS002", "Gender and Society", 3, ""],
                      ["GEST003", "The Contemporary World", 3, ""],
                      ["PEHF224", "PATHFIT 4: Team Sports", 2, "PEHF213"],
                    ].map(([code, title, units, prereq], idx) => (
                      <tr key={idx} className="border-t">
                        <td className="px-4 py-2">{code}</td>
                        <td className="px-4 py-2">{title}</td>
                        <td className="px-4 py-2">{units}</td>
                        <td className="px-4 py-2">{prereq}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 font-semibold">
                      <td colSpan={2} className="px-4 py-2">
                        TOTAL NUMBER OF UNITS
                      </td>
                      <td colSpan={2} className="px-4 py-2">
                        24
                      </td>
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
                      <th className="px-4 py-2 border-b">COURSE TITLE</th>
                      <th className="px-4 py-2 border-b">No. of Units</th>
                      <th className="px-4 py-2 border-b">Pre-requisite</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    {[
                      ["PMAT311", "Advanced Calculus", 3, "PMAT223"],
                      ["PMAT312", "Differential Equations", 3, "PMAT223"],
                      [
                        "PMAT313",
                        "Elementary Number Theory",
                        3,
                        "PMAT124, PMAT223",
                      ],
                      ["GESC001", "Life and Works of Rizal", 3, ""],
                      ["GELE003", "English in the Workplace", 3, ""],
                      [
                        "IRMC002",
                        "Peace Education and Indigenous People's & Culture",
                        3,
                        "",
                      ],
                    ].map(([code, title, units, prereq], idx) => (
                      <tr key={idx} className="border-t">
                        <td className="px-4 py-2">{code}</td>
                        <td className="px-4 py-2">{title}</td>
                        <td className="px-4 py-2">{units}</td>
                        <td className="px-4 py-2">{prereq}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 font-semibold">
                      <td colSpan={2} className="px-4 py-2">
                        TOTAL NUMBER OF UNITS
                      </td>
                      <td className="px-4 py-2">18</td>
                      <td className="px-4 py-2"></td>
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
                      <th className="px-4 py-2 border-b">COURSE TITLE</th>
                      <th className="px-4 py-2 border-b">No. of Units</th>
                      <th className="px-4 py-2 border-b">Pre-requisite</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    {[
                      ["PMAT314", "Modern Geometry", 3, "PMAT224, PMAT212"],
                      ["PMAT315", "Numerical Analysis", 3, "PMAT224, PMAT312"],
                      ["MATH ELECTIVE 3", "Math Elective 3", 3, ""],
                      [
                        "FREE ELECTIVE 1",
                        "Graph Theory and Applications",
                        3,
                        "PMAT224",
                      ],
                      ["MAQE321", "", 3, ""],
                      ["GELE002", "Technical English", 3, ""],
                    ].map(([code, title, units, prereq], idx) => (
                      <tr key={idx} className="border-t">
                        <td className="px-4 py-2">{code}</td>
                        <td className="px-4 py-2">{title || ""}</td>
                        <td className="px-4 py-2">{units}</td>
                        <td className="px-4 py-2">{prereq}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 font-semibold">
                      <td colSpan={2} className="px-4 py-2">
                        TOTAL NUMBER OF UNITS
                      </td>
                      <td className="px-4 py-2">18</td>
                      <td className="px-4 py-2"></td>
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
                      <th className="px-4 py-2 border-b">COURSE TITLE</th>
                      <th className="px-4 py-2 border-b">UNITS</th>
                      <th className="px-4 py-2 border-b">PRE-REQUISITE</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    {[
                      ["PMAT411", "Complex Analysis", 3, "PMAT311"],
                      ["FREE ELECTIVE 2", "Free Elective 2", 3, "PMAT111"],
                      ["MAQE411", "Thesis I", 3, "PMAT315"],
                    ].map(([code, title, units, prereq], idx) => (
                      <tr key={idx} className="border-t">
                        <td className="px-4 py-2">{code}</td>
                        <td className="px-4 py-2">{title}</td>
                        <td className="px-4 py-2">{units}</td>
                        <td className="px-4 py-2">{prereq}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 font-semibold">
                      <td colSpan={3} className="px-4 py-2">
                        TOTAL
                      </td>
                      <td className="px-4 py-2">9</td>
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
                      <th className="px-4 py-2 border-b">COURSE TITLE</th>
                      <th className="px-4 py-2 border-b">UNITS</th>
                      <th className="px-4 py-2 border-b">PRE-REQUISITE</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    {[
                      ["MAQE421", "Thesis II", 3, "MAQE411"],
                      [
                        "MOJT421",
                        "On-the-Job Training (OJT)",
                        3,
                        "MAQE411 / MAQE421",
                      ],
                    ].map(([code, title, units, prereq], idx) => (
                      <tr key={idx} className="border-t">
                        <td className="px-4 py-2">{code}</td>
                        <td className="px-4 py-2">{title}</td>
                        <td className="px-4 py-2">{units}</td>
                        <td className="px-4 py-2">{prereq}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 font-semibold">
                      <td colSpan={3} className="px-4 py-2">
                        TOTAL
                      </td>
                      <td className="px-4 py-2">6</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Additional Information */}
      <section className="bg-white w-full py-10 px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Total Units */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">
              Additional Information
            </h3>
            <p className="text-lg text-gray-700">
              <strong>Total Number of Units:</strong> 145
            </p>
          </motion.div>

          {/* Math Electives */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              Math Electives
            </h3>
            <div className="overflow-x-auto rounded-lg shadow">
              <table className="min-w-full text-left border border-gray-300">
                <thead className="bg-gray-100 text-gray-800">
                  <tr>
                    <th className="px-4 py-2 border-b">COURSE CODE</th>
                    <th className="px-4 py-2 border-b">COURSE TITLE</th>
                    <th className="px-4 py-2 border-b">No. of Units</th>
                    <th className="px-4 py-2 border-b">Pre-requisite</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700">
                  {[
                    ["MATE001", "Discrete Mathematics", 3, "PREC111"],
                    ["MATE002", "Mathematical Modeling", 3, "PMAT311, PMAT224"],
                    ["MATE003", "Actuarial Mathematics", 3, "NMFC212"],
                    ["MATE004", "Advanced Calculus II", 3, "PMAT311"],
                  ].map(([code, title, units, prereq], idx) => (
                    <tr key={idx} className="border-t">
                      <td className="px-4 py-2">{code}</td>
                      <td className="px-4 py-2">{title}</td>
                      <td className="px-4 py-2">{units}</td>
                      <td className="px-4 py-2">{prereq}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Free Electives */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              Free Electives
            </h3>
            <div className="overflow-x-auto rounded-lg shadow">
              <table className="min-w-full text-left border border-gray-300">
                <thead className="bg-gray-100 text-gray-800">
                  <tr>
                    <th className="px-4 py-2 border-b">COURSE CODE</th>
                    <th className="px-4 py-2 border-b">COURSE TITLE</th>
                    <th className="px-4 py-2 border-b">No. of Units</th>
                    <th className="px-4 py-2 border-b">Pre-requisite</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700">
                  {[
                    ["MAFE001", "Operations Research", 3, "-"],
                    ["MAFE002", "Fundamentals Computing II", 3, "PMAT111"],
                    [
                      "MAFE003",
                      "History and Development of Fundamental Ideas in Mathematics",
                      3,
                      "-",
                    ],
                  ].map(([code, title, units, prereq], idx) => (
                    <tr key={idx} className="border-t">
                      <td className="px-4 py-2">{code}</td>
                      <td className="px-4 py-2">{title}</td>
                      <td className="px-4 py-2">{units}</td>
                      <td className="px-4 py-2">{prereq}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm mt-2 text-gray-600 italic">
              Note: Fundamentals Computing I and II consist of 2 units lecture &
              1 unit lab.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
