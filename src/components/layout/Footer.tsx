'use client';

import React from 'react';
import Image from 'next/image';

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-t from-green-100 via-green-50 to-white text-green-800 px-6 py-6 overflow-hidden">
     
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <Image
          src="/Education-rafiki.svg"
          alt="floating book 1"
          width={100}
          height={100}
          className="absolute top-5 left-[15%] animate-float-slow opacity-70"
        />
        <Image
          src="/Editorial commision-amico (2).svg"
          alt="floating book 2"
          width={100}
          height={100}
          className="absolute bottom-10 right-[12%] animate-float-slow delay-2000 opacity-70"
        />
      </div>

      <div className="relative z-10 text-center mt-4">
        <h2 className="text-xl sm:text-2xl font-extrabold text-green-800 mb-2">
          خلّي كتبك تفيد غيرك... وكمان تربح!
        </h2>
        <p className="text-green-700 max-w-md mx-auto mb-4 text-sm sm:text-base leading-relaxed">
          عندك كتب أو نوط ما عدت تحتاجها؟ اعرضها للبيع أو التبادل مع طلاب مثلك.
        </p>
        <a
          href="#"
          className="inline-block rounded-full border border-green-600 px-6 py-2 text-sm font-semibold text-green-700 hover:bg-green-600 hover:text-white transition duration-200"
        >
          ابدأ البيع أو التبادل الآن
        </a>

        <div className="mt-4 flex justify-center">
          <Image
            src="/Bibliophile-rafiki.svg"
            alt="Students with books"
            width={250}
            height={250}
            className="max-w-full h-auto"
          />
        </div>
      </div>

     
      <div className="relative z-10 border-t mt-6 pt-3 text-center text-xs text-green-600">
        <p>&copy; {new Date().getFullYear()} نُوطّتي - جميع الحقوق محفوظة</p>
        <div className="mt-2 flex justify-center gap-4 rtl:flex-row-reverse text-[11px]">
          <a href="#" className="hover:text-green-800 transition-colors duration-200">الشروط</a>
          <a href="#" className="hover:text-green-800 transition-colors duration-200">الخصوصية</a>
          <a href="#" className="hover:text-green-800 transition-colors duration-200">الكوكيز</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
