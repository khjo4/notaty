"use client";

import { motion } from "framer-motion";
import { FaLightbulb, FaUsers, FaRocket, FaHandshake } from "react-icons/fa";

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto p-8 sm:p-12 bg-gray-50 rounded-3xl shadow-xl mt-12 mb-12">
      {/* العنوان الرئيسي */}
      <motion.h1
        className="text-4xl md:text-5xl font-extrabold text-green-700 text-center mb-6"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        من نحن
      </motion.h1>

      {/* المقدمة */}
      <motion.p
        className="text-lg text-gray-700 text-center max-w-3xl mx-auto leading-relaxed"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.7 }}
      >
        نحن فريق شغوف بالعلم والمعرفة، نسعى من خلال منصتنا إلى{" "}
        <span className="font-bold text-green-600">تسهيل الوصول إلى الكتب والمراجع</span> 
        وجعل عملية البحث عنها ومشاركتها أكثر سهولة وسلاسة. نؤمن أن المعرفة هي الطريق لبناء مستقبل أفضل، 
        ولذلك أنشأنا هذه المنصة لتكون{" "}
        <span className="font-bold">جسرًا بين القرّاء والمحتوى الهادف</span>.
      </motion.p>

      {/* رؤيتنا ورسالتنا */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-14">
        <motion.div
          className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-shadow border-l-8 border-green-500"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.7 }}
        >
          <h2 className="text-2xl font-bold text-green-700 mb-4">رؤيتنا</h2>
          <p className="text-gray-700 leading-relaxed">
            أن نكون المنصة الأولى التي تمكّن الجميع من الوصول إلى مصادر المعرفة بسهولة، 
            وأن نصنع بيئة تعاونية تساعد على{" "}
            <span className="font-semibold">نشر الثقافة وتعزيز التعلم المستمر</span>.
          </p>
        </motion.div>

        <motion.div
          className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-shadow border-l-8 border-green-500"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          <h2 className="text-2xl font-bold text-green-700 mb-4">رسالتنا</h2>
          <p className="text-gray-700 leading-relaxed">
            نؤمن أن <span className="font-semibold">المعرفة قوة</span>، ومشاركتها هي أعظم أشكال العطاء.
            هدفنا هو توفير منصة آمنة، سهلة وملهمة تساعد على مشاركة الكتب والأفكار بين الجميع.
          </p>
        </motion.div>
      </div>

      {/* قيمنا */}
      <motion.div
        className="bg-white mt-14 p-10 rounded-3xl shadow-lg"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        <h2 className="text-2xl font-bold text-green-700 mb-8 text-center">قيمنا</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {[{
            icon: <FaLightbulb className="mx-auto text-green-600 text-3xl mb-3" />,
            title: "الشغف بالتعلم",
            desc: "نسعى دائمًا لتطوير أنفسنا وتوسيع آفاقنا."
          },{
            icon: <FaUsers className="mx-auto text-green-600 text-3xl mb-3" />,
            title: "المشاركة المجتمعية",
            desc: "نؤمن بقيمة التعاون ومشاركة الموارد."
          },{
            icon: <FaRocket className="mx-auto text-green-600 text-3xl mb-3" />,
            title: "الابتكار المستمر",
            desc: "نعمل باستمرار على تحسين التجربة."
          },{
            icon: <FaHandshake className="mx-auto text-green-600 text-3xl mb-3" />,
            title: "المصداقية والشفافية",
            desc: "نضع الثقة في صميم كل ما نقدمه."
          }].map((item, index) => (
            <motion.div
              key={index}
              className="p-6 bg-green-50 rounded-2xl shadow-md hover:shadow-lg transition transform hover:-translate-y-1"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + index * 0.2, duration: 0.6 }}
            >
              {item.icon}
              <h3 className="text-lg font-semibold text-green-700">{item.title}</h3>
              <p className="text-gray-600 mt-2">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* دعوة للانضمام */}
      <motion.div
        className="text-center mt-14 bg-green-50 p-8 rounded-3xl shadow-lg"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.7, duration: 0.7 }}
      >
        <h2 className="text-2xl font-bold text-green-700 mb-4">انضم إلينا!</h2>
        <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed">
          كن جزءًا من رحلتنا، وشاركنا شغفنا بالمعرفة، وساعدنا في بناء{" "}
          <span className="font-semibold">مجتمع معرفي ملهم</span>.
        </p>
      </motion.div>
    </div>
  );
}
