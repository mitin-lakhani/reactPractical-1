// Features.jsx
import {
  Rocket,
  BarChart3,
  BriefcaseBusiness,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export default function Features() {
  const cards = [
    {
      title: "Launch Your First Website",
      subtitle: "For Beginners",
      icon: <Rocket size={90} />,
      bg: "bg-yellow-200",
      glow: "from-yellow-300/40 to-yellow-500/30",
      button: "bg-yellow-500",
      tags: [
        "Visual Builder",
        "Documentation",
        "Support",
        "Prebuilt Website",
      ],
    },

    {
      title: "Generate Leads And Conversions",
      subtitle: "For Marketers",
      icon: <BarChart3 size={90} />,
      bg: "bg-green-200",
      glow: "from-green-300/40 to-green-500/30",
      button: "bg-green-500",
      tags: [
        "Design",
        "SEO",
        "Shop Builder",
        "Form Builder",
      ],
    },

    {
      title: "Take Your Projects To The Next Level",
      subtitle: "For Professionals",
      icon: <BriefcaseBusiness size={90} />,
      bg: "bg-sky-200",
      glow: "from-sky-300/40 to-sky-500/30",
      button: "bg-sky-500",
      tags: [
        "All-In-One",
        "Patcher",
        "WCAG",
        "Dynamic Data",
      ],
    },
  ];

  return (
    <section className="relative overflow-hidden w-full mx-auto bg-[#f5f5f3] py-20">
      
      {/* Container */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:grid-cols-2 lg:grid-cols-3 lg:px-8">
        
        {cards.map((card, index) => (
          <div
            key={index}
            className={`
              group relative overflow-hidden rounded-4xl
              border border-white/30
              ${card.bg}
              p-8 shadow-[0_20px_60px_rgba(0,0,0,0.08)]
              backdrop-blur-xl
              transition-all duration-500
              hover:-translate-y-4
              hover:shadow-[0_30px_80px_rgba(0,0,0,0.15)]
            `}
          > 
            {/* Floating Sparkles */}
            <Sparkles
              size={22}
              className="
                absolute right-6 top-6
                text-white/70
                opacity-0 transition duration-500
                group-hover:rotate-12
                group-hover:opacity-100
              "
            />

            {/* Subtitle */}
            <p className="relative z-10 text-center text-sm font-medium tracking-wide text-gray-700">
              {card.subtitle}
            </p>

            {/* Title */}
            <h2
              className="
                relative z-10 mt-4
                text-center text-3xl
                font-black leading-tight
                text-[#222]
              "
            >
              <span
                className="
                  inline-block transition duration-500
                  group-hover:scale-105
                "
              >
                {card.title}
              </span>
            </h2>

            {/* Icon Section */}
            <div className="relative z-10 mt-10 flex justify-center">
              
              {/* Icon Glow */}
              <div
                className="
                  absolute h-32 w-32 rounded-full
                  bg-white/40 blur-2xl
                "
              ></div>

              {/* Icon */}
              <div
                className="
                  relative flex h-40 w-40 items-center
                  justify-center rounded-full
                  border border-white/30
                  bg-white/20 shadow-xl
                  backdrop-blur-xl
                  transition duration-500
                  group-hover:rotate-6
                  group-hover:scale-110
                "
              >
                <div className="text-[#222]">
                  {card.icon}
                </div>
              </div>
            </div>

            {/* Tags */}
            <div
              className="
                relative z-10 mt-10
                flex flex-wrap justify-center gap-3
              "
            >
              {card.tags.map((tag, tagIndex) => (
                <button
                  key={tagIndex}
                  className={`
                    rounded-xl ${card.button}
                    px-4 py-2 text-sm
                    font-semibold text-white
                    shadow-lg transition duration-300
                    hover:scale-105
                    hover:shadow-2xl
                  `}
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Hover Arrow */}
            <div
              className="
                absolute bottom-6 right-6
                flex h-12 w-12 items-center
                justify-center rounded-full
                bg-white/30 backdrop-blur-xl
                opacity-0 shadow-xl
                transition duration-500
                group-hover:translate-x-0
                group-hover:opacity-100
              "
            >
              <ArrowRight size={20} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}