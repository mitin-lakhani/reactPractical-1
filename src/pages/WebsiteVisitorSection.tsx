function WebsiteVisitorSection() {
  const cards = [
    {
      title: "Easy Learning",
      description:
        "Learn modern technologies with simple explanations and practical examples.",
      icon: "📘",
    },
    {
      title: "Interactive Projects",
      description:
        "Build real-world projects and improve your development skills faster.",
      icon: "💻",
    },
    {
      title: "Fast Development",
      description:
        "Create responsive and modern websites using the latest technologies.",
      icon: "⚡",
    },
    {
      title: "Community Support",
      description:
        "Connect with developers and learn together with guided support.",
      icon: "🤝",
    },
  ];

  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Build & Learn Technology The Easy Way
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Learn modern development with interactive projects, practical
            examples, and easy-to-understand content.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => (
            <div
              key={index}
              className="
                group
                relative
                overflow-hidden
                rounded-3xl
                border border-white/10
                bg-white/5
                backdrop-blur-lg
                p-8
                transition-all
                duration-500
                hover:-translate-y-2
                hover:border-cyan-400
                hover:shadow-[0_0_40px_rgba(34,211,238,0.4)]
              "
            >
              {/* Glow Effect */}
              <div
                className="
                  absolute
                  inset-0
                  bg-linear-to-r
                  from-cyan-500/0
                  via-cyan-500/10
                  to-purple-500/0
                  opacity-0
                  group-hover:opacity-100
                  transition duration-500
                "
              />

              {/* Icon */}
              <div className="text-5xl mb-6 relative z-10">
                {card.icon}
              </div>

              {/* Title */}
              <h3
                className="
                  text-2xl
                  font-semibold
                  mb-4
                  relative
                  z-10
                  group-hover:text-cyan-400
                  transition
                "
              >
                {card.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 relative z-10 leading-7">
                {card.description}
              </p>

              {/* Bottom Border Glow */}
              <div
                className="
                  absolute
                  bottom-0
                  left-0
                  h-1
                  w-0
                  bg-cyan-400
                  transition-all
                  duration-500
                  group-hover:w-full
                "
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WebsiteVisitorSection;