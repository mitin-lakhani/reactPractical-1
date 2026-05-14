// Hero.jsx
import {
  ArrowRight,
  Play,
  Star,
  Sparkles,
  BadgeCheck,
} from "lucide-react";
import Features from "../cards/ProductCard";
import InteractiveFeatures from "./InteractiveFeatures";
import WebBuilderToolSection from "./WebBuilderToolSection";
import WebsiteVisitorSection from "./WebsiteVisitorSection";
 function Hero(){
  return (
    <section className="relative overflow-hidden bg-[#f5f5f3]  lg:min-h-screen ">
      
      {/* Glow Effects */}
      {/* <div className="absolute -left-25 top-20 h-72 w-72 rounded-full bg-green-300/40 blur-3xl"></div> */}

      <div className="absolute bottom-10 -right-20 h-80 w-80 rounded-full bg-blue-300/40 blur-3xl"></div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        
        {/* LEFT CONTENT */}
        <div className="relative z-10">
          
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-200 bg-white px-5 py-2 shadow-md backdrop-blur-lg">
            <Sparkles
              size={18}
              className="text-green-500"
            />

            <span className="text-sm font-semibold text-gray-700">
              Trusted By 1M+ Users
            </span>
          </div>

          {/* Heading */}
          <h1 className="max-w-xl text-5xl font-black leading-tight tracking-tight text-[#222] sm:text-6xl lg:text-7xl">
            The Ultimate
            <br />

            <span className="relative inline-block">
              Online Store

              {/* Underline Glow */}
              <span className="absolute bottom-2 left-0 h-3 w-full rounded-full bg-green-300/40 blur-md"></span>
            </span>

            <br />
            Website Builder
          </h1>

          {/* Description */}
          <p className="mt-8 max-w-lg text-lg leading-8 text-gray-600">
            Trusted by beginners, marketers &
            professionals. Built with usability and
            performance in mind.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            
            {/* Primary Button */}
            <button className="group relative overflow-hidden rounded-2xl bg-black px-8 py-4 text-lg font-semibold text-white transition duration-300 hover:scale-105">
              
              {/* Glow */}
              <span className="absolute inset-0 bg-linear-to-r from-green-400 to-green-500 opacity-0 transition duration-500 group-hover:opacity-100"></span>

              <span className="relative z-10 flex items-center justify-center gap-3">
                Start Designing

                <ArrowRight
                  size={20}
                  className="transition group-hover:translate-x-1"
                />
              </span>
            </button>

            {/* Secondary Button */}
            <button className="group flex items-center justify-center gap-3 rounded-2xl border border-gray-300 bg-white px-8 py-4 text-lg font-semibold shadow-sm transition duration-300 hover:border-black hover:shadow-xl">
              <Play
                size={18}
                className="transition group-hover:scale-110"
              />

              Watch Demo
            </button>
          </div>

          {/* Stats */}
          <div className="mt-14 grid max-w-md grid-cols-2 gap-8 border-t border-gray-300 pt-8">
            
            {/* Stat 1 */}
            <div>
              <h2 className="text-4xl font-black text-[#222]">
                1,050,000+
              </h2>

              <p className="mt-2 text-gray-600">
                People Trust Avada
              </p>
            </div>

            {/* Stat 2 */}
            <div>
              <h2 className="text-4xl font-black text-[#222]">
                26,555+
              </h2>

              <div className="mt-2 flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((item) => (
                  <Star
                    key={item}
                    size={16}
                    className="fill-black text-black"
                  />
                ))}
              </div>

              <p className="mt-2 text-gray-600">
                Average 5-Star Reviews
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE SECTION */}
        <div className="relative flex items-center justify-center">
          
          {/* Main Glow */}
          <div className="absolute h-125 w-125 rounded-full bg-green-300/30 blur-3xl"></div>

          {/* Image Card */}
          <div className="group relative overflow-hidden rounded-4xl border border-white/40 bg-white/50 p-3 shadow-2xl backdrop-blur-2xl transition duration-500 hover:-translate-y-2">
            
            {/* Top Floating Toolbar */}
            <div className="absolute left-1/2 top-5 z-20 flex -translate-x-1/2 items-center gap-2 rounded-xl bg-black/80 px-4 py-3 shadow-xl backdrop-blur-lg">
              
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                  key={item}
                  className="h-3 w-3 rounded-full bg-white/70"
                ></div>
              ))}

              <button className="ml-3 rounded-md bg-blue-500 px-4 py-1 text-xs font-semibold text-white">
                Save
              </button>
            </div>

            {/* Main Image */}
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
              alt="hero"
              className="h-full w-full rounded-[26px] object-cover transition duration-700 group-hover:scale-105"
            />

            {/* Floating Left Card */}
            <div className="absolute -left-5 top-28 rounded-2xl border border-white/30 bg-white/90 p-4 shadow-2xl backdrop-blur-xl">
              
              <div className="space-y-2">
                <div className="h-2 w-20 rounded-full bg-gray-300"></div>

                <div className="flex gap-2">
                  <div className="h-8 w-8 rounded-lg bg-blue-500"></div>

                  <div className="h-8 w-8 rounded-lg bg-gray-200"></div>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <div className="h-3 w-10 rounded-full bg-gray-300"></div>

                  <div className="rounded-md bg-blue-500 px-2 py-1 text-xs text-white">
                    Yes
                  </div>

                  <div className="rounded-md bg-gray-200 px-2 py-1 text-xs">
                    No
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Bottom Card */}
            <div className="absolute -right-5 bottom-8 rounded-2xl border border-white/30 bg-white/90 p-3 shadow-2xl backdrop-blur-xl">
              
              <div className="grid grid-cols-5 gap-1">
                {Array.from({ length: 20 }).map((_, index) => (
                  <div
                    key={index}
                    className="h-4 w-4 rounded-sm bg-linear-to-br from-pink-400 to-purple-500"
                  ></div>
                ))}
              </div>
            </div>

            {/* Floating Center Card */}
            <div className="absolute bottom-16 left-1/2 flex -translate-x-1/2 items-center gap-4 rounded-2xl border border-green-300 bg-green-100/90 px-6 py-4 shadow-2xl backdrop-blur-xl">
              
              <BadgeCheck
                size={26}
                className="text-green-600"
              />

              <div>
                <h3 className="text-3xl font-black text-[#222]">
                  1,000,000
                </h3>

                <p className="text-sm text-gray-600">
                  Professional Websites
                </p>
              </div>
            </div>

            {/* Floating Button */}
            <button className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-xl transition hover:scale-105">
              Start Designing

              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
      <Features/>
      <InteractiveFeatures/>
      <WebBuilderToolSection/>
      <WebsiteVisitorSection/>
    </section>
    

  );
}
export default Hero;