import { Carousel } from 'flowbite-react';
import React from 'react';

const Slider = () => (
  <section className="h-auto bg-gradient-to-br from-green-100 to-white w-full overflow-hidden rounded-2xl shadow-lg relative">

    <div className="absolute top-0 left-0 w-32 h-32 bg-green-200 rounded-full opacity-30 blur-2xl animate-pulse"></div>
    <div className="absolute bottom-0 right-0 w-40 h-40 bg-green-300 rounded-full opacity-20 blur-3xl animate-bounce"></div>
    <div className="absolute top-1/2 left-10 w-24 h-24 bg-green-100 rounded-full opacity-40 blur-xl animate-float"></div>

    <div className="max-w-screen-xl mx-auto flex flex-col-reverse md:flex-row items-center gap-10 px-6 md:px-16 py-10 relative z-10">
 
      <div className="w-[260px] h-[260px] md:w-[380px] md:h-[380px] relative animate-float drop-shadow-2xl">
        <img
          src="/Bibliophile-bro (1).svg"
          alt="فتاة تحمل كتب"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="max-w-xl text-center md:text-right">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-green-800 leading-snug mb-6">
          أهلاً بك في <span className="text-green-700">نوطتي</span>
        </h1>
        <p className="text-base sm:text-lg text-gray-700 mb-8 leading-relaxed">
          منصتك الذكية لتبادل الكتب والنوط والقرطاسية بين الطلاب السوريين بكل سهولة وأمان.
        </p>
        <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full shadow-xl transition duration-300 transform hover:scale-105 hover:shadow-2xl">
          ابدأ الآن
        </button>
      </div>
    </div>
  </section>
);


export default Slider;
