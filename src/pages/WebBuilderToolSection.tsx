import { motion } from "framer-motion";
import {
  Rocket,
  LayoutDashboard,
  WandSparkles,
  Zap,
  ShieldCheck,
  Globe,
} from "lucide-react";

const features = [
  {
    icon: <LayoutDashboard size={32} />,
    title: "Drag & Drop Builder",
    desc: "Easily create stunning layouts with smooth drag and drop functionality.",
  },
  {
    icon: <Zap size={32} />,
    title: "Lightning Fast",
    desc: "Optimized performance for faster loading and better user experience.",
  },
  {
    icon: <Globe size={32} />,
    title: "Responsive Design",
    desc: "Perfectly responsive layouts for desktop, tablet, and mobile devices.",
  },
  {
    icon: <ShieldCheck size={32} />,
    title: "SEO Optimized",
    desc: "Improve search visibility with modern SEO-friendly architecture.",
  },
  {
    icon: <WandSparkles size={32} />,
    title: "Modern Components",
    desc: "Beautiful reusable UI components with interactive animations.",
  },
  {
    icon: <Rocket size={32} />,
    title: "Easy Deployment",
    desc: "Launch your website quickly with simple deployment workflow.",
  },
];

export default function WebsiteBuilderSection() {
  return (
    <section className="relative overflow-hidden bg-[#050816] py-20 text-white">
      
      {/* Background Glow */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl"></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <h1 className="bg-linear-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl lg:text-6xl">
            Build Stunning Websites Faster
          </h1>

          <p className="mt-6 text-base leading-7 text-gray-300 sm:text-lg">
            Create modern, responsive, and high-performance websites with
            interactive UI components and powerful customization tools.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.04,
                rotate: 1,
              }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
            >
              
              {/* Glow Effect */}
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="absolute inset-0 bg-linear-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10"></div>
              </div>

              {/* Animated Border */}
              <div className="absolute inset-0 rounded-3xl border border-cyan-400/20 group-hover:border-cyan-400/60"></div>

              <div className="relative z-10">
                <div className="mb-5 inline-flex rounded-2xl bg-linear-to-r from-cyan-500 to-blue-600 p-4 text-white shadow-lg shadow-cyan-500/30">
                  {item.icon}
                </div>

                <h3 className="text-2xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-300">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Button */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-16 flex justify-center"
        >
          <motion.button
            whileHover={{
              scale: 1.08,
              boxShadow: "0px 0px 25px rgba(34,211,238,0.6)",
            }}
            whileTap={{ scale: 0.95 }}
            className="relative overflow-hidden rounded-full bg-linear-to-r from-cyan-500 via-blue-500 to-purple-500 px-8 py-4 text-lg font-semibold text-white shadow-xl"
          >
            <span className="relative z-10">
              Start Building
            </span>

            {/* Shine Animation */}
            <span className="absolute -left-full top-0 h-full w-1/2 rotate-12 bg-white/20 blur-lg transition-all duration-700 group-hover:left-[120%]"></span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}