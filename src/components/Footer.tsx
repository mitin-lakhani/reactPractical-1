import {
  FaFacebookF,
  FaInstagram,
  FaGithub,
  FaLinkedinIn,
  FaArrowRight,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-16">
        
        {/* Top Section */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          
          {/* Logo & About */}
          <div>
            <h2 className="text-3xl font-bold mb-5">
              Dev<span className="text-cyan-400">Flow</span>
            </h2>

            <p className="text-gray-400 leading-7">
              Build modern websites with interactive UI, responsive layouts,
              and smooth user experience using latest technologies.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-8">
              {[
                {
                  icon: <FaFacebookF />,
                  link: "https://facebook.com",
                },
                {
                  icon: <FaInstagram />,
                  link: "https://instagram.com",
                },
                {
                  icon: <FaGithub />,
                  link: "https://github.com",
                },
                {
                  icon: <FaLinkedinIn />,
                  link: "https://linkedin.com",
                },
              ].map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="
                    h-12 w-12
                    rounded-full
                    border border-white/10
                    flex items-center justify-center
                    bg-white/5
                    text-lg
                    transition-all duration-300
                    hover:border-cyan-400
                    hover:text-cyan-400
                    hover:shadow-[0_0_20px_rgba(34,211,238,0.5)]
                    hover:-translate-y-1
                  "
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Quick Links</h3>

            <ul className="space-y-4">
              {["Home", "About", "Services", "Projects", "Contact"].map(
                (link, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="
                        group
                        flex items-center gap-3
                        text-gray-400
                        transition duration-300
                        hover:text-cyan-400
                      "
                    >
                      <FaArrowRight className="text-sm group-hover:translate-x-1 transition" />

                      <span
                        className="
                          border-b border-transparent
                          group-hover:border-cyan-400
                          transition-all duration-300
                        "
                      >
                        {link}
                      </span>
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Resources</h3>

            <ul className="space-y-4">
              {[
                "Documentation",
                "Tutorials",
                "Privacy Policy",
                "Terms & Conditions",
                "Support",
              ].map((item, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="
                      group
                      text-gray-400
                      inline-block
                      transition duration-300
                      hover:text-cyan-400
                    "
                  >
                    <span
                      className="
                        border-b border-transparent
                        group-hover:border-cyan-400
                        transition-all duration-300
                      "
                    >
                      {item}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-semibold mb-6">
              Subscribe Newsletter
            </h3>

            <p className="text-gray-400 mb-5 leading-7">
              Get latest updates and modern development tips directly in your
              inbox.
            </p>

            <div className="flex flex-col gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="
                  w-full
                  rounded-xl
                  border border-white/10
                  bg-white/5
                  px-4 py-3
                  outline-none
                  transition
                  focus:border-cyan-400
                "
              />

              <button
                className="
                  rounded-xl
                  bg-cyan-400
                  text-black
                  font-semibold
                  py-3
                  transition-all duration-300
                  hover:shadow-[0_0_25px_rgba(34,211,238,0.6)]
                  hover:scale-[1.02]
                "
              >
                Subscribe Now
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div
          className="
            mt-14
            pt-6
            border-t border-white/10
            flex flex-col md:flex-row
            items-center
            justify-between
            gap-4
          "
        >
          <p className="text-gray-500 text-sm">
            © 2026 DevFlow. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            {["Privacy", "Terms", "Cookies"].map((item, index) => (
              <a
                key={index}
                href="#"
                className="
                  text-sm
                  text-gray-400
                  border-b border-transparent
                  hover:border-cyan-400
                  hover:text-cyan-400
                  transition-all duration-300
                "
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;