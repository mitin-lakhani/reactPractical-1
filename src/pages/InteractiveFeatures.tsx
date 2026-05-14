// InteractiveFeatures.jsx
import { useState } from "react";

import {
  LayoutDashboard,
  Monitor,
  PenTool,
  Image,
  ShoppingCart,
  FileText,
  Rocket,
  WandSparkles,
} from "lucide-react";

export default function InteractiveFeatures() {
  const features = [
    {
      id: 1,
      title: "Live Visual Builder",
      icon: <LayoutDashboard size={18} />,
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      description:
        "Build modern layouts visually with real-time editing and smooth workflow.",
    },

    {
      id: 2,
      title: "Layout Builder",
      icon: <Monitor size={18} />,
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
      description:
        "Create flexible responsive layouts for all screen sizes easily.",
    },

    {
      id: 3,
      title: "Header Builder",
      icon: <PenTool size={18} />,
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
      description:
        "Design interactive sticky headers with animations and responsive navigation.",
    },

    {
      id: 4,
      title: "Mega Menu",
      icon: <ShoppingCart size={18} />,
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
      description:
        "Create professional mega menus with dropdown interaction and icons.",
    },

    {
      id: 5,
      title: "Footer Builder",
      icon: <FileText size={18} />,
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978",
      description:
        "Build responsive footer sections with grid layout and CTA areas.",
    },

    {
      id: 6,
      title: "Form Builder",
      icon: <Image size={18} />,
      image:
        "https://images.unsplash.com/photo-1559028012-481c04fa702d",
      description:
        "Interactive forms with validation, smooth animations and user experience.",
    },

    {
      id: 7,
      title: "Performance Wizard",
      icon: <Rocket size={18} />,
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475",
      description:
        "Optimize performance and loading speed with advanced controls.",
    },
  ];

  const [activeFeature, setActiveFeature] = useState(features[0]);

  return (
    <section className="relative overflow-hidden bg-[#f5f5f3] py-20">
      
      {/* Glow Effects */}
      {/* <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-yellow-300/30 blur-3xl"></div> */}

      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-green-300/30 blur-3xl"></div>

      {/* Container */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="mb-14 text-center">
          
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/50 px-5 py-2 shadow-lg backdrop-blur-xl">
            <WandSparkles
              size={18}
              className="text-yellow-500"
            />

            <span className="text-sm font-semibold text-gray-700">
              Interactive Website Builder
            </span>
          </div>

          <h2 className="text-4xl font-black text-[#222] sm:text-5xl">
            Design Anything, Build Everything
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-600">
            Click different features from the sidebar to
            explore interactive tools with smooth
            transitions and responsive design.
          </p>
        </div>

        {/* Main Grid */}
        <div
          className="
            grid gap-8
            lg:grid-cols-[320px_1fr]
            items-start
          "
        >

          {/* LEFT SIDEBAR */}
          <div
            className="
              relative overflow-hidden rounded-4xl
              border border-white/40
              bg-white/50 p-5
              shadow-2xl backdrop-blur-2xl
            "
          >

            {/* Sidebar Glow */}
            <div className="absolute inset-0 bg-linear-to-br from-white/20 to-white/5"></div>

            <div className="relative z-10 flex flex-col gap-3">
              
              {features.map((feature) => (
                <button
                  key={feature.id}
                  onClick={() =>
                    setActiveFeature(feature)
                  }
                  className={`
                    group flex items-center gap-4
                    rounded-2xl px-5 py-4
                    text-left transition-all duration-300
                    ${
                      activeFeature.id === feature.id
                        ? "bg-black text-white shadow-xl"
                        : "bg-white/40 text-gray-700 hover:bg-white hover:shadow-lg"
                    }
                  `}
                >
                  
                  {/* Icon */}
                  <div
                    className={`
                      flex h-10 w-10 items-center justify-center rounded-xl transition
                      ${
                        activeFeature.id === feature.id
                          ? "bg-white/20"
                          : "bg-black text-white"
                      }
                    `}
                  >
                    {feature.icon}
                  </div>

                  {/* Text */}
                  <div>
                    <h3 className="font-semibold">
                      {feature.title}
                    </h3>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div
            className="
              relative overflow-hidden rounded-[36px]
              border border-white/40
              bg-white/40 p-4 sm:p-6 lg:p-8
              shadow-2xl backdrop-blur-2xl
            "
          >
          {/* Background Glow */}
            <div className="absolute left-10 top-10 h-60 w-60 rounded-full bg-yellow-300/20 blur-3xl"></div>

            <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-green-300/20 blur-3xl"></div>

            {/* Image Section */}
            <div className="relative z-10">
              {/* Main Image */}
              <div
                className="
                  group overflow-hidden rounded-[28px]
                  border border-white/30
                  shadow-2xl
                "
              >
                <img
                  src={activeFeature.image}
                  alt={activeFeature.title}
                  className="
                    h-70 w-full
                    object-cover
                    transition duration-700
                    group-hover:scale-105
                    sm:h-87.5
                    lg:h-125
                  "
                />
              </div>

              {/* Floating Content Card */}
              <div
                className="
                  absolute bottom-5 left-1/2 z-20
                  w-[90%] max-w-xl
                  -translate-x-1/2
                  rounded-[28px]
                  border border-white/30
                  bg-white/70 p-5
                  shadow-2xl backdrop-blur-xl
                "
              >
                <h3 className="text-2xl font-black text-[#222]">
                  {activeFeature.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {activeFeature.description}
                </p>

                {/* Action Buttons */}
                {/* <div className="mt-5 grid grid-cols-2 gap-3 sm:flex">
                  
                  <button className="rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:scale-105">
                    Explore
                  </button>

                  <button className="rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-semibold transition hover:border-black">
                    Learn More
                  </button>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}