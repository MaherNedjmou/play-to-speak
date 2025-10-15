"use client";
import { motion } from "framer-motion";
import { MessageCircle, Calendar, Search, Gamepad2, Target, Users } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: MessageCircle,
    title: "علاج النطق والتأهيل اللغوي",
    desc: "جلسات فردية وجماعية لتحسين النطق وتنمية اللغة باستخدام أحدث الأساليب العلمية والألعاب التعليمية الممتعة.",
    color: "from-pink-400 to-rose-400",
    bgColor: "bg-pink-50",
    iconColor: "text-pink-600"
  },
  {
    icon: Calendar,
    title: "متى يجب تقييم نطق الطفل؟",
    desc: "إذا لاحظت تأخرًا في الكلام أو صعوبة في نطق الأصوات أو استخدام الإشارات أكثر من الكلمات — التقييم المبكر يساعد على التدخل في الوقت المناسب.",
    color: "from-purple-400 to-indigo-400",
    bgColor: "bg-purple-50",
    iconColor: "text-purple-600"
  },
  {
    icon: Search,
    title: "الحالات التي نعالجها",
    desc: "صعوبات النطق، تأخر الكلام، اضطرابات اللغة، التأتأة، الشفة الأرنبية، الحنك المشقوق، وما بعد العمليات الجراحية.",
    color: "from-blue-400 to-cyan-400",
    bgColor: "bg-blue-50",
    iconColor: "text-blue-600"
  },
  {
    icon: Gamepad2,
    title: "نهج العلاج المرح",
    desc: "نجعل العلاج تجربة ممتعة من خلال الدمج بين الجلسات التقليدية والألعاب التعليمية التفاعلية التي تحفّز الطفل وتزيد دافعيته.",
    color: "from-orange-400 to-amber-400",
    bgColor: "bg-orange-50",
    iconColor: "text-orange-600"
  },
  {
    icon: Target,
    title: "أساليب العلاج المقدمة",
    list: [
      "جلسات فردية وجماعية",
      "ألعاب إلكترونية تفاعلية",
      "برامج لتأخر الكلام والتأتأة",
      "تدريب الأهل والمتابعة المنزلية",
      "تقييم شامل وخطة علاجية فردية",
    ],
    color: "from-teal-400 to-emerald-400",
    bgColor: "bg-teal-50",
    iconColor: "text-teal-600"
  },
  {
    icon: Users,
    title: "برامج تدريب للأولياء",
    desc: `في "ألعب لأتكلم" نؤمن أن العلاج الحقيقي لا يحدث فقط داخل الجلسة، بل يمتد إلى كل لحظة في حياة الطفل.
لهذا أطلقنا برامج دعم وتدريب خاصة للأهل، لنمنحكم الأدوات والمعرفة لتصبحوا شركاء فاعلين في تنمية مهارات النطق واللغة لطفلكم.`,
    list: [
      "تحفيز النطق واللغة أثناء اللعب اليومي",
      "طرق التعامل الإيجابي مع صعوبات التواصل",
      "تصميم بيئة منزلية غنية بالكلام والتفاعل",
      "مهارات المتابعة والتعزيز بين الجلسات العلاجية",
      "فهم المراحل الطبيعية لتطور اللغة وتوقعاتها"
    ],
    color: "from-yellow-400 to-amber-500",
    bgColor: "bg-yellow-50",
    iconColor: "text-yellow-600"
  },
];


export default function ServicesSection() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-orange-50 flex flex-col items-center py-20 px-6 text-gray-800">
      {/* Header Section */}
      <motion.div
        className="text-center mb-16 max-w-3xl"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl font-bold text-orange-500 mb-12 relative inline-block">
          خدماتنا في ألعب لأتكلم
        </h1>
        <p className="text-xl text-gray-600 mt-4">
          نقدم أفضل برامج علاج النطق والتأهيل اللغوي للأطفال بطرق حديثة وممتعة
        </p>
      </motion.div>

      {/* Services Grid */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl w-full mb-16">
        {services.map((service, idx) => (
          <motion.div
            key={idx}
            className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.15, duration: 0.5 }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
          >
            {/* Gradient Header */}
            <div className={`bg-gradient-to-r ${service.color} p-6 relative overflow-hidden`}>
              <div className="relative z-10 filter drop-shadow-lg">
                {<service.icon  className="text-white w-10 h-10"/>}
              </div>
            </div>

            {/* Card Content */}
            <div className="p-6">
              <h3 className={`text-2xl font-bold ${service.iconColor} mb-4 text-right`}>
                {service.title}
              </h3>
              
              {service.desc && (
                <p className="text-gray-700 leading-relaxed text-right mb-4">
                  {service.desc}
                </p>
              )}
              
              {service.list && (
                <ul className="space-y-2 text-right">
                  {service.list.map((item, i) => (
                    <motion.li
                      key={i}
                      className={`flex items-center justify-end gap-2 text-gray-700 ${service.bgColor} rounded-lg p-2 flex-row-reverse`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.15 + i * 0.1 }}
                    >
                      <span>{item}</span>
                      <span className="text-xl">✓</span>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            {/* Hover Effect Border */}
            <div className={`h-2 bg-gradient-to-r ${service.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-right`}></div>
          </motion.div>
        ))}
      </div>

      {/* CTA Section */}
      <motion.div
        className="text-center space-y-6"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <Link href="/contact" className="inline-block bg-orange-500 hover:bg-orange-600 hover:shadow-lg text-white font-bold py-4 px-8 rounded-full transition-colors duration-300">
          احجز موعدك الان
        </Link>
      </motion.div>
    </div>
  );
}