"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

export default function SignIn() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = await signIn("credentials", {
      redirect: false,
      email: formData.email,
      password: formData.password,
    });

    if (result?.error) {
      toast.error("البريد الإلكتروني أو كلمة المرور غير صحيحة");
      return;
    }

    toast.success("تم تسجيل الدخول بنجاح!");
    router.push("/");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-green-100 to-green-200 px-6 py-12">
      <motion.div
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 sm:p-10"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* شعار وصورة */}
        <div className="flex flex-col items-center mb-6">
          <img
            src="/Bibliophile-rafiki.svg"
            alt="Your Company"
            className="w-40 h-40 animate-float mb-4"
          />
          <h2 className="text-2xl font-bold text-green-700 text-center">
            تسجيل الدخول
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-1">
              البريد الإلكتروني
            </label>
            <input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="block w-full rounded-xl border border-gray-300 px-4 py-2 text-gray-900 shadow-sm outline-none focus:ring-2 focus:ring-green-500 transition"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-900 mb-1">
              كلمة المرور
            </label>
            <input
              id="password"
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="block w-full rounded-xl border border-gray-300 px-4 py-2 text-gray-900 shadow-sm outline-none focus:ring-2 focus:ring-green-500 transition"
            />
          </div>

          <motion.button
            type="submit"
            className="w-full rounded-xl bg-green-600 px-4 py-2 text-white font-semibold shadow-md hover:bg-green-700 transition"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            تسجيل الدخول
          </motion.button>
        </form>

    
        <p className="mt-6 text-center text-sm text-gray-500">
          لا تملك حساب؟{" "}
          <a
            href="/auth/register"
            className="font-semibold text-green-700 hover:text-green-600 transition"
          >
            إنشاء حساب جديد
          </a>
        </p>
      </motion.div>
    </div>
  );
}
