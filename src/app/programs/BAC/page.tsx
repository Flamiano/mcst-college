"use client";

import Navbar from "@/comps/Navbar";
import Footer from "@/comps/Footer";
import Image from "next/image";
import { motion } from "framer-motion";

export default function ArtsCom() {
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
            Bachelor of Arts in Communication
          </p>
        </motion.div>
      </section>

      {/* Gallery */}
      <section className="bg-white w-full py-16 px-4">
        <div className="flex flex-col md:flex-row md:flex-wrap lg:flex-nowrap gap-6 justify-center items-center">
          {/* Left Side */}
          <div className="w-full md:w-2/3 lg:w-1/2 h-[250px] md:h-[400px] lg:h-[700px]">
            <Image
              src="/assets/courses/b-art-com/1.jpg"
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
                src="/assets/courses/b-art-com/2.jpg"
                alt="Image 2"
                className="object-cover w-full h-full rounded-2xl"
                width={400}
                height={350}
                priority
              />
            </div>
            <div className="w-full h-[200px] md:h-1/2 lg:h-[340px]">
              <Image
                src="/assets/courses/b-art-com/3.jpg"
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
            A Bachelor of Arts in Communication opens the door to a wide array
            of exciting and meaningful career paths. Whether you&apos;re passionate
            about media, public relations, digital content, or organizational
            communication, this program equips you with the skills to thrive in
            today’s fast-paced communication landscape.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Career 1 */}
            <div className="bg-gray-50 rounded-2xl shadow p-6 hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Public Relations Specialist
              </h3>
              <p className="text-gray-600 text-sm">
                Develop and maintain a positive public image for organizations,
                craft media releases, and coordinate public events to increase
                brand awareness.
              </p>
            </div>

            {/* Career 2 */}
            <div className="bg-gray-50 rounded-2xl shadow p-6 hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Media Producer / Broadcaster
              </h3>
              <p className="text-gray-600 text-sm">
                Work in television, radio, or digital platforms to produce
                engaging content, deliver news, and entertain or inform diverse
                audiences.
              </p>
            </div>

            {/* Career 3 */}
            <div className="bg-gray-50 rounded-2xl shadow p-6 hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Corporate Communications Officer
              </h3>
              <p className="text-gray-600 text-sm">
                Serve as the voice of a company, managing internal and external
                messaging, crisis communication, and brand consistency.
              </p>
            </div>

            {/* Career 4 */}
            <div className="bg-gray-50 rounded-2xl shadow p-6 hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Content Creator / Social Media Manager
              </h3>
              <p className="text-gray-600 text-sm">
                Strategize and create content across platforms, build online
                communities, and track engagement to enhance digital presence.
              </p>
            </div>

            {/* Career 5 */}
            <div className="bg-gray-50 rounded-2xl shadow p-6 hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Advertising & Marketing Executive
              </h3>
              <p className="text-gray-600 text-sm">
                Combine creative and strategic thinking to promote products,
                services, or ideas across various media channels.
              </p>
            </div>

            {/* Career 6 */}
            <div className="bg-gray-50 rounded-2xl shadow p-6 hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Writer / Editor / Journalist
              </h3>
              <p className="text-gray-600 text-sm">
                Research, write, and edit stories for print, broadcast, or
                online media. Help shape public opinion and inform society.
              </p>
            </div>
          </div>

          <p className="text-lg text-gray-300 mt-12 max-w-full text-center">
            Whether your goal is to be a voice in media, a strategist in
            business, or a storyteller in digital platforms — a BA in
            Communication empowers you to lead, connect, and create meaningful
            change in any field you choose.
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
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    {[
                      ["GELF111", "Purposive Communication", 3],
                      ["GESS111", "Understanding the Self", 3],
                      ["GEPH111", "Readings in Philippine History", 3],
                      ["GEMT111", "Mathematics in the Modern World", 3],
                      ["CCBA125", "Introduction to Communication Media", 3],
                      ["NSTP111", "CWTS 1", 3],
                      ["PEHF111", "PATHFIT I", 2],
                      ["IRMC111", "Mandaluyong Culture and History", 1],
                    ].map(([code, title, units], idx) => (
                      <tr key={idx} className="border-t">
                        <td className="px-4 py-2">{code}</td>
                        <td className="px-4 py-2">{title}</td>
                        <td className="px-4 py-2">{units}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 font-semibold">
                      <td colSpan={2} className="px-4 py-2">
                        TOTAL
                      </td>
                      <td className="px-4 py-2">21</td>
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
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    {[
                      ["GEHH002", "Art Appreciation", 3],
                      ["GEST121", "Science, Technology, and Society", 3],
                      ["GEHH003", "Ethics", 3],
                      ["GEST003", "The Contemporary World", 3],
                      ["CCBA213", "Communication Culture and Society", 3],
                      ["NSTP122", "CWTS 2", 3],
                      ["PEHF122", "PATHFIT II", 2],
                    ].map(([code, title, units], idx) => (
                      <tr key={idx} className="border-t">
                        <td className="px-4 py-2">{code}</td>
                        <td className="px-4 py-2">{title}</td>
                        <td className="px-4 py-2">{units}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 font-semibold">
                      <td colSpan={2} className="px-4 py-2">
                        TOTAL
                      </td>
                      <td className="px-4 py-2">20</td>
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
                      <th className="px-4 py-2 border-b">COURSE TITLE</th>
                      <th className="px-4 py-2 border-b">UNITS</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    {[
                      ["GESS002", "Gender & Society", 3],
                      ["GEHH001", "Philippine Popular Culture", 3],
                      ["CCBA213", "Development Communication", 3],
                      ["ELBA214", "Introduction to Theater Arts", 3],
                      ["ELBA215", "Speech and Drama", 3],
                      [
                        "GELH001",
                        "Kontekswalidong Komunikasyon sa Filipino",
                        3,
                      ],
                      ["PEHF213", "PATHFIT3: Dance", 2],
                    ].map(([code, title, units], idx) => (
                      <tr key={idx} className="border-t">
                        <td className="px-4 py-2">{code}</td>
                        <td className="px-4 py-2">{title}</td>
                        <td className="px-4 py-2">{units}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 font-semibold">
                      <td colSpan={2} className="px-4 py-2">
                        TOTAL
                      </td>
                      <td className="px-4 py-2">20</td>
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
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    {[
                      ["GEMT222", "Elementary Statistics", 3],
                      ["GESCO01", "Life and Works of Rizal", 3],
                      ["CCBA223", "Communication Theory", 3],
                      [
                        "RCBA224",
                        "Risk Disaster and Humanitarian Communication",
                        3,
                      ],
                      ["RCBA225", "Introduction to Film", 3],
                      ["GELH002", "Panitikang Panlipunan", 3],
                      ["PEHF224", "PATHFIT4- Team Sports", 2],
                    ].map(([code, title, units], idx) => (
                      <tr key={idx} className="border-t">
                        <td className="px-4 py-2">{code}</td>
                        <td className="px-4 py-2">{title}</td>
                        <td className="px-4 py-2">{units}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 font-semibold">
                      <td colSpan={2} className="px-4 py-2">
                        TOTAL
                      </td>
                      <td className="px-4 py-2">20</td>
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
                      <th className="px-4 py-2 border-b">UNITS</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    {[
                      ["CCBA311", "Communication Research", 3],
                      ["RCBA313", "Advertising Principles and Practices", 3],
                      ["ELBA314", "Game Development", 3],
                      ["ELBA315", "Theater Production", 3],
                      ["ELBA316", "Multimedia Arts", 3],
                    ].map(([code, title, units], idx) => (
                      <tr key={idx} className="border-t">
                        <td className="px-4 py-2">{code}</td>
                        <td className="px-4 py-2">{title}</td>
                        <td className="px-4 py-2">{units}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 font-semibold">
                      <td colSpan={2} className="px-4 py-2">
                        TOTAL
                      </td>
                      <td className="px-4 py-2">15</td>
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
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    {[
                      ["CCBA321", "Communication Media Laws and Ethics", 3],
                      ["ELBA322", "Digital Imaging", 3],
                      ["ELBA323", "Performance Media", 3],
                      ["ELBA324", "Creative Writing", 3],
                      ["ELBA325", "Cross-Cultural Communication", 3],
                    ].map(([code, title, units], idx) => (
                      <tr key={idx} className="border-t">
                        <td className="px-4 py-2">{code}</td>
                        <td className="px-4 py-2">{title}</td>
                        <td className="px-4 py-2">{units}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 font-semibold">
                      <td colSpan={2} className="px-4 py-2">
                        TOTAL
                      </td>
                      <td className="px-4 py-2">15</td>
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
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    {[
                      ["ELBA411", "Thesis 1", 3],
                      ["CCBA412", "Communication Planning", 3],
                      ["ELBA413", "Organizational Culture", 3],
                      ["RCBA414", "Journalism Principles", 3],
                      [
                        "IRMCO02",
                        "Peace Education and Indigenous People's Culture",
                        3,
                      ],
                    ].map(([code, title, units], idx) => (
                      <tr key={idx} className="border-t">
                        <td className="px-4 py-2">{code}</td>
                        <td className="px-4 py-2">{title}</td>
                        <td className="px-4 py-2">{units}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 font-semibold">
                      <td colSpan={2} className="px-4 py-2">
                        TOTAL
                      </td>
                      <td className="px-4 py-2">15</td>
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
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    {[
                      ["ELBA421", "Thesis 2", 3],
                      ["CCBA422", "Communication Management", 3],
                      ["RCBA433", "Knowledge Management", 3],
                      ["GECD000", "Community Development", 3],
                    ].map(([code, title, units], idx) => (
                      <tr key={idx} className="border-t">
                        <td className="px-4 py-2">{code}</td>
                        <td className="px-4 py-2">{title}</td>
                        <td className="px-4 py-2">{units}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100 font-semibold">
                      <td colSpan={2} className="px-4 py-2">
                        TOTAL
                      </td>
                      <td className="px-4 py-2">12</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Summer Semester */}
      <section className="bg-white w-full py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-gray-700 mb-4">
              Summer
            </h3>
            <div className="overflow-x-auto rounded-lg shadow">
              <table className="min-w-full text-left border border-gray-300">
                <thead className="bg-gray-100 text-gray-800">
                  <tr>
                    <th className="px-4 py-2 border-b">COURSE CODE</th>
                    <th className="px-4 py-2 border-b">COURSE TITLE</th>
                    <th className="px-4 py-2 border-b">UNITS</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700">
                  <tr className="border-t">
                    <td className="px-4 py-2">–</td>
                    <td className="px-4 py-2">INTERNSHIP (300 hrs.)</td>
                    <td className="px-4 py-2">3</td>
                  </tr>
                  <tr className="bg-gray-100 font-semibold">
                    <td colSpan={2} className="px-4 py-2">
                      TOTAL
                    </td>
                    <td className="px-4 py-2">3</td>
                  </tr>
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
