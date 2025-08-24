"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaFacebookF, FaWhatsapp, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("تم إرسال رسالتك بنجاح ✅");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <motion.div
      className="max-w-4xl mx-auto p-8 bg-white rounded-3xl shadow-2xl mt-12 mb-12"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
 
      <motion.h1
        className="text-4xl md:text-5xl font-extrabold text-green-700 mb-6 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        تواصل معنا
      </motion.h1>

  
      <p className="text-gray-600 text-center mb-8">
        إذا كان لديك أي استفسار أو اقتراح، لا تتردد في مراسلتنا عبر النموذج أدناه أو من خلال وسائل التواصل الاجتماعي.
      </p>

      <div className="flex justify-center gap-6 mb-8">
        <a
          href="https://www.facebook.com/YourPage"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-800 transition-colors text-2xl"
        >
          <FaFacebookF />
        </a>
        <a
          href="https://wa.me/1234567890"
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-500 hover:text-green-700 transition-colors text-2xl"
        >
          <FaWhatsapp />
        </a>
        <a
          href="https://www.instagram.com/YourProfile"
          target="_blank"
          rel="noopener noreferrer"
          className="text-pink-500 hover:text-pink-700 transition-colors text-2xl"
        >
          <FaInstagram />
        </a>
        <a
          href="https://www.linkedin.com/in/YourProfile"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-700 hover:text-blue-900 transition-colors text-2xl"
        >
          <FaLinkedinIn />
        </a>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block mb-2 text-gray-700 font-medium">
            الاسم الكامل
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div>
          <label htmlFor="email" className="block mb-2 text-gray-700 font-medium">
            البريد الإلكتروني
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div>
          <label htmlFor="message" className="block mb-2 text-gray-700 font-medium">
            رسالتك
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            value={formData.message}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
          ></textarea>
        </div>

        <motion.button
          type="submit"
          className="w-full py-3 px-6 bg-green-700 text-white font-semibold rounded-xl hover:bg-green-800 transition-all duration-300 shadow-md"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          إرسال الرسالة
        </motion.button>

        {status && (
          <motion.p
            className="text-green-600 text-center mt-4 font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {status}
          </motion.p>
        )}
      </form>
    </motion.div>
  );
}
