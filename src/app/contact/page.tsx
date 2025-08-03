"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Navbar from "@/comps/Navbar";
import Footer from "@/comps/Footer";

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white font-sans overflow-hidden">
      <Navbar />

      {/* Contact Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-700 via-blue-800 to-blue-900 overflow-hidden h-[50vh] lg:h-[80vh] font-sans">
        <div className="max-w-7xl mx-auto h-full grid grid-cols-1 lg:grid-cols-2 items-center relative z-10">
          {/* Left Side: Contact Info */}
          <div className="z-20 px-6 py-20 text-white">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
                <span className="block">Let&apos;s Talk.</span>
                <span className="block text-blue-100">
                  Get in Touch with MCST
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <p className="mt-4 text-lg text-blue-100 sm:mt-6 max-w-xl">
                Whether you’re a student, parent, or guest, we’re here to help.
              </p>
            </motion.div>
          </div>

          {/* Right Side: Logo styled like SVG */}
          <motion.div
            className="absolute right-0 bottom-0 top-0 hidden lg:flex justify-end items-center w-1/2 pr-12 pointer-events-none"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <Image
              src="/logo.png"
              alt="Roel State University Logo"
              width={600}
              height={600}
              className="object-contain w-full max-w-md opacity-80"
              priority
            />
          </motion.div>
        </div>
      </section>

      {/* Main */}
      <section className="bg-white py-20 px-4 sm:px-6 lg:px-8 font-sans">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-blue-900 mt-1" />
                <div>
                  <h4 className="font-semibold text-blue-900">Main Campus</h4>
                  <p className="text-gray-600">
                    Welfareville Compound, Barangay Addition Hills, Mandaluyong
                    City 1550
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-blue-900 mt-1" />
                <div>
                  <h4 className="font-semibold text-blue-900">Phone</h4>
                  <a
                    href="tel:0287160352"
                    className="text-gray-600 hover:underline cursor-pointer"
                  >
                    (02) 87160352
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-blue-900 mt-1" />
                <div>
                  <h4 className="font-semibold text-blue-900">Email</h4>
                  <a
                    href="mailto:registrarsoffice@mcst.edu.ph"
                    className="text-gray-600 hover:underline cursor-pointer"
                  >
                    registrarsoffice@mcst.edu.ph
                  </a>
                </div>
              </div>
            </div>

            {/* Google Map */}
            <motion.div
              className="rounded-lg overflow-hidden shadow-lg"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!4v1754211980746!6m8!1m7!1sCaLoGEj9IdCMcv0fA2d-Nw!2m2!1d14.58445422793973!2d121.0350214413535!3f235.9863274654789!4f5.327640846470601!5f0.7820865974627469"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </motion.div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            className="h-full flex items-center justify-center mt-12 lg:mt-0"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="w-full h-full">
              <Image
                src="/assets/facilities/2.jpg"
                alt="Contact Campus"
                width={600}
                height={500}
                className="w-full h-full rounded-2xl shadow-2xl object-cover"
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
