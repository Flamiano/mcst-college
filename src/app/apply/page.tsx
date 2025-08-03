"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Navbar from "@/comps/Navbar";
import Footer from "@/comps/Footer";

export default function ApplyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-800 via-blue-900 to-blue-950 h-[60vh] lg:h-[80vh] overflow-hidden">
        <div className="max-w-7xl mx-auto h-full grid grid-cols-1 lg:grid-cols-2 items-center relative z-10">
          {/* Text Content */}
          <div className="z-20 px-6 pt-16 sm:pt-20 text-white">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
                Begin Your Future
              </h1>
              <p className="mt-2 text-blue-300 text-base sm:text-lg">
                At Mandaluyong College of Science and Technology
              </p>
              <p className="mt-4 text-sm sm:text-base md:text-lg text-blue-100 max-w-md">
                Unlock your potential with world-class programs tailored for
                <strong> new applicants</strong> and{" "}
                <strong>transferees</strong>. Join a thriving academic community
                that fosters innovation, leadership, and excellence.
              </p>
            </motion.div>
          </div>

          {/* Logo Image (hidden on small screens) */}
          <motion.div
            className="absolute right-0 bottom-0 top-0 hidden lg:flex justify-end items-center w-1/2 pr-12 pointer-events-none"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <Image
              src="/logo.png"
              alt="MCST Logo"
              width={600}
              height={600}
              className="object-contain w-full max-w-md opacity-90"
              priority
            />
          </motion.div>
        </div>
      </section>

      {/* Enrollment Section */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Google Map */}
          <div className="rounded-lg overflow-hidden shadow-lg w-full h-[300px] sm:h-[400px] lg:h-full">
            <iframe
              src="https://www.google.com/maps/embed?pb=!4v1754211980746!6m8!1m7!1sCaLoGEj9IdCMcv0fA2d-Nw!2m2!1d14.58445422793973!2d121.0350214413535!3f235.9863274654789!4f5.327640846470601!5f0.7820865974627469"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            ></iframe>
          </div>

          {/* Enrollment Procedure */}
          <motion.div
            className="bg-gray-50 p-6 sm:p-8 rounded-lg shadow-lg space-y-4 w-full"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-xl sm:text-2xl font-bold text-blue-900">
              Enrollment Procedure (Continuing Students)
            </h2>
            <p className="text-gray-700 text-sm sm:text-base">
              A.Y. 2025–2026 (1st Semester) <br />
              <strong>June 16–20, 2025</strong>
            </p>

            <h3 className="font-semibold text-blue-800">Requirements</h3>
            <ul className="list-disc list-inside text-gray-800 space-y-1 text-sm sm:text-base">
              <li>Certificate of Registration (2nd Sem: A.Y. 2024-2025)</li>
              <li>Duly Signed Clearance (2nd Sem, A.Y. 2024-2025)</li>
              <li>Program of Study Evaluation Form</li>
            </ul>

            <h3 className="font-semibold text-blue-800">
              Enrollment Procedure
            </h3>
            <ol className="list-decimal list-inside text-gray-800 space-y-1 text-sm sm:text-base">
              <li>
                Submit the signed Clearance and Evaluated Program of Study to
                the Registrar Office.
              </li>
              <li>
                Receive the Certificate of Registration with academic schedule.
              </li>
            </ol>
          </motion.div>
        </div>

        {/* Schedule Table */}
        <div className="mt-12 overflow-x-auto">
          <h3 className="text-lg sm:text-xl font-bold text-blue-900 mb-4">
            Enrollment Schedule (A.Y. 2025–2026 1st Semester)
          </h3>
          <table className="w-full border text-left text-sm sm:text-base text-gray-700">
            <thead className="bg-blue-100 text-blue-900 font-semibold">
              <tr>
                <th className="py-2 px-4 border">Date</th>
                <th className="py-2 px-4 border">Time</th>
                <th className="py-2 px-4 border">Year Level</th>
                <th className="py-2 px-4 border">Section</th>
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "June 16, 2025 to July 07, 2025",
                  "8:00AM–5:00PM",
                  "Incoming 1st Year",
                  "-",
                ],
                [
                  "June 16, 2025",
                  "8:00AM–12:00PM",
                  "Incoming 2nd Year",
                  "ABCOMM11 & BSIS11",
                ],
                [
                  "June 16, 2025",
                  "1:00PM–5:00PM",
                  "Incoming 2nd Year",
                  "ABCOMM12 & BSIS12",
                ],
                [
                  "June 17, 2025",
                  "8:00AM–12:00PM",
                  "Incoming 2nd Year",
                  "ABCOMM13 & BSIS13",
                ],
                [
                  "June 17, 2025",
                  "1:00PM–5:00PM",
                  "Incoming 3rd Year",
                  "ABCOMM21 & BSIS21",
                ],
                [
                  "June 18, 2025",
                  "8:00AM–12:00PM",
                  "Incoming 3rd Year",
                  "ABCOMM22 & BSIS22",
                ],
                [
                  "June 18, 2025",
                  "1:00PM–5:00PM",
                  "Incoming 2nd Year",
                  "BSMATH11",
                ],
                [
                  "June 18, 2025",
                  "1:00PM–5:00PM",
                  "Incoming 3rd Year",
                  "BSMATH21",
                ],
              ].map(([date, time, year, section], index) => (
                <tr key={index} className="border-b hover:bg-blue-50">
                  <td className="py-2 px-4 border">{date}</td>
                  <td className="py-2 px-4 border">{time}</td>
                  <td className="py-2 px-4 border">{year}</td>
                  <td className="py-2 px-4 border">{section}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Footer />
    </div>
  );
}
