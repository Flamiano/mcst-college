"use client";
import Navbar from "@/comps/Navbar";
import Footer from "@/comps/Footer";
import { motion } from "framer-motion";
import Image from "next/image";
import { Target, Eye, GraduationCap, Users, Layers, Star } from "lucide-react";

export default function AboutPage() {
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

      {/* Programs Section  */}
      <section className="w-full bg-white py-16 px-6">
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Side: Text and Stats */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Discover Our Impact: Key Statistics at Mandaluyong College of
              Science and Technology
            </h2>
            <p className="text-gray-700 text-lg mb-8">
              At MCST, we pride ourselves on our vibrant community. Our
              commitment to excellence is reflected in our impressive
              statistics.
            </p>

            <div className="space-y-6">
              {/* Card 1 */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 shadow-sm">
                <h3 className="text-3xl font-bold text-blue-700 mb-2">420+</h3>
                <p className="text-gray-800">
                  Students enrolled in diverse academic programs.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 shadow-sm">
                <h3 className="text-3xl font-bold text-blue-700 mb-2">20+</h3>
                <p className="text-gray-800">
                  Dedicated faculty and staff supporting student success.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Side: 2x2 Images */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-4"
          >
            <div className="relative w-full aspect-square">
              <Image
                src="/assets/courses/b-art-com/1.jpg"
                alt="Bachelor of Arts in Communication"
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 50vw"
                className="rounded-xl object-cover shadow-md"
              />
            </div>
            <div className="relative w-full aspect-square">
              <Image
                src="/assets/courses/bs-math/1.jpg"
                alt="BS Mathematics"
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 50vw"
                className="rounded-xl object-cover shadow-md"
              />
            </div>
            <div className="relative w-full aspect-square">
              <Image
                src="/assets/courses/bsis/1.jpg"
                alt="BS Information Systems"
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 50vw"
                className="rounded-xl object-cover shadow-md"
              />
            </div>
            <div className="relative w-full aspect-square">
              <Image
                src="/assets/other/2.jpg"
                alt="Campus View"
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 50vw"
                className="rounded-xl object-cover shadow-md"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Goals and Philosophy Section */}
      <section className="bg-white px-6 sm:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <h2 className="text-4xl font-bold text-[#0b2344]">Goals</h2>
            <ul className="list-disc list-inside text-gray-700 text-base space-y-2 pl-2">
              <li>Provide Mandaleño access to quality higher education.</li>
              <li>
                Support optimum advancement in instruction, technology,
                research, innovation, and resource generation.
              </li>
              <li>
                Collaborate with various educational, technical, and
                professional stakeholders for genuine public service.
              </li>
              <li>
                Foster institutional effectiveness and efficiency for continuous
                improvement and total quality management.
              </li>
              <li>
                Produce graduates who are locally and internationally competent
                with a high sense of nationalism.
              </li>
            </ul>

            <h2 className="text-3xl font-semibold text-[#0b2344] mt-10">
              Philosophy
            </h2>
            <p className="text-gray-700 text-base leading-relaxed">
              Mandaluyong College of Science and Technology advocates the
              culture of excellence in science and technology that is anchored
              on the principles of quality instruction, dynamic research and
              innovation, continuous improvement, public service, and
              nationalism.
            </p>
          </motion.div>

          {/* Right Column: Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <img
              src="/assets/other/4.jpg"
              alt="MCST Vision"
              className="rounded-2xl shadow-xl w-full max-w-md object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white py-16 px-6 sm:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-[#0b2344] p-8 rounded-2xl shadow-md text-center"
          >
            <div className="flex justify-center mb-4 text-blue-700">
              <Target className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-semibold mb-2 text-white">
              Our Mission
            </h3>
            <p className="text-gray-300 text-lg">
              To cultivate a culture of excellence in Science and Technology
              pursuing the improvement of the quality of life of every Mandaleño
              to bring about the city&apos;s sustainable development and resiliency
              towards nation building.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bg-[#0b2344] p-8 rounded-2xl shadow-md text-center"
          >
            <div className="flex justify-center mb-4 text-green-700">
              <Eye className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-semibold mb-2 text-white">
              Our Vision
            </h3>
            <p className="text-gray-300 text-lg">
              A college of distinction in Science and Technology committed to
              produce high caliber and employable graduates.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-white py-16 px-6 sm:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column: Title and Core Values */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl font-bold text-[#0b2344] mb-2">
                Mandaluyong College of Science and Technology
              </h2>
              <p className="text-lg text-gray-700">
                MCST Core Values represent the shared beliefs of the Mandaleño.
                These beliefs define a genuine Mandaleño through six key ideals:
              </p>
            </motion.div>

            {/* Core Values List */}
            <motion.ul
              className="space-y-4 text-gray-800 text-base"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {[
                {
                  title: "Naglilingkod",
                  desc: "Genuine service to the general public.",
                },
                {
                  title: "Kumakalinga",
                  desc: "Caring and nurturing people, the environment, and the country.",
                },
                {
                  title: "Disiplinado",
                  desc: "Integrity anchored on responsibility and accountability.",
                },
                {
                  title: "Gawa Hindi Salita",
                  desc: "Known for actions rather than words.",
                },
                {
                  title: "Makabansa",
                  desc: "High sense of nationalism and concern for the greater good.",
                },
                {
                  title: "Kahusayan",
                  desc: "Academic excellence, effective governance, and leadership.",
                },
              ].map((value, idx) => (
                <li key={idx}>
                  <span className="font-semibold text-blue-800">
                    {value.title}:
                  </span>{" "}
                  {value.desc}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Right Column: Image with Text */}
          <motion.div
            className="flex flex-col items-center justify-center text-center space-y-4"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img
              src="/assets/other/3.jpg"
              alt="MCST Campus"
              className="rounded-2xl shadow-xl w-full max-w-md object-cover"
            />
            <div className="max-w-md mt-4">
              <h3 className="text-xl font-semibold text-[#0b2344] mb-1">
                Our Campus
              </h3>
              <p className="text-gray-700 text-sm">
                A center of excellence fostering academic growth, character
                development, and community service in the heart of Mandaluyong.
              </p>
            </div>
          </motion.div>
        </div>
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
      <section
        className="relative bg-center bg-no-repeat bg-cover py-20 px-6 text-white"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(11, 35, 68, 0.85), rgba(11, 35, 68, 0.85)), url('/logo.png')",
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
              Advancing Science. Empowering Mandaleños.
            </h2>
            <p className="text-base md:text-lg mb-10 opacity-90">
              At Mandaluyong College of Science and Technology, we champion
              excellence in instruction, innovation, and inclusive education.
              Our commitment is rooted in public service, research, and
              producing globally competitive graduates with a strong sense of
              nationalism. Be part of a future-forward institution shaping the
              leaders of tomorrow.
            </p>
            <a
              href="/admissions"
              className="inline-block bg-white text-[#0b2344] font-semibold px-6 py-3 rounded-full shadow-md hover:bg-gray-200 transition"
            >
              Join the MCST Community
            </a>
          </motion.div>

          {/* Stacked Full-Width Images */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true }}
          >
            <img
              src="/assets/facilities/1.jpg"
              alt="MCST Facility 1"
              className="rounded-xl w-full h-64 object-cover"
            />
            <img
              src="/assets/facilities/2.jpg"
              alt="MCST Facility 2"
              className="rounded-xl w-full h-64 object-cover"
            />
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
