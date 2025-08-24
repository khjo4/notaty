"use client";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white">
      <DotLottieReact
    src="https://lottie.host/4ea6403f-b1c8-4233-a01d-6ac47dece2cb/bx170X0r6X.lottie"  loop
        autoplay
        className="w-100 h-100"
      />
      <p className="mt-4 text-green-700 font-bold text-lg">
        جاري تحميل الصفحة...
      </p>
    </div>
  );
}
