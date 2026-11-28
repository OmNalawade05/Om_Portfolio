
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FiArrowUpRight, FiMapPin } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="border-t border-transparent shadow-[0_-2px_9px_rgba(0,0,0,0.25)] bg-gradient-to-r from-cream via-[#FFF9E9] to-[#F5F1E5] px-4 py-3 sm:px-6 sm:py-4">
      <div className="mx-auto max-w-5xl">

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-4 lg:grid-cols-3 lg:gap-8">

          {/* BRAND */}
          <div className="flex flex-col items-start">
            <h2 className="font-display text-lg font-extrabold text-forest">
              Om<span className="text-gold">.</span>
            </h2>

            <p className="mt-1.5 max-w-xs text-xs leading-5 text-moss">
              Aspiring software developer passionate about building
              scalable applications, solving real-world problems,
              and creating meaningful digital experiences.
            </p>

            {/* SOCIAL ICONS */}
            <div className="mt-2 flex items-center gap-3">
              <a
                href="https://www.linkedin.com/in/om-nalawade-b944822b0?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-forest transition-all duration-300 hover:-translate-y-1 hover:text-gold"
              >
                <FaLinkedinIn size={17} />
              </a>

              <a
                href="https://github.com/OmNalawade05"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-forest transition-all duration-300 hover:-translate-y-1 hover:text-gold"
              >
                <FaGithub size={17} />
              </a>

              <a
                href="mailto:omnalawade.24@gmail.com"
                aria-label="Email"
                className="text-forest transition-all duration-300 hover:-translate-y-1 hover:text-gold"
              >
                <MdEmail size={19} />
              </a>
            </div>

            {/* LOCATION */}
            <div className="mt-2 flex items-center gap-1.5 text-xs text-moss">
              <FiMapPin size={14} className="shrink-0 text-gold" />
              Kolhapur, Maharashtra, India
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="mb-2 font-display text-sm font-bold text-forest">
              Quick Links
            </h3>

            <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-moss sm:grid-cols-1">
              <a href="#home" className="w-fit transition-all duration-300 hover:translate-x-1 hover:text-gold">
                Home
              </a>

              <a href="#about" className="w-fit transition-all duration-300 hover:translate-x-1 hover:text-gold">
                About
              </a>

              <a href="#featured-projects" className="w-fit transition-all duration-300 hover:translate-x-1 hover:text-gold">
                Projects
              </a>

              <a href="#education" className="w-fit transition-all duration-300 hover:translate-x-1 hover:text-gold">
                Education
              </a>

              <a href="#experience" className="w-fit transition-all duration-300 hover:translate-x-1 hover:text-gold">
                Experience
              </a>
            </div>
          </div>

          {/* RESUME */}
          <div className="sm:col-span-2 sm:flex sm:flex-col sm:items-center sm:text-center lg:col-span-1 lg:items-start lg:text-left">
            <h3 className="mb-1.5 font-display text-sm font-bold text-forest">
              Resume
            </h3>

            <p className="mb-2 max-w-sm text-xs leading-5 text-moss">
              Want to know more about my technical skills,
              projects, education, and experience?
              Take a look at my resume.
            </p>

            <a
              href="/resume.pdf"
              download="Om_Nalawade_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-bold text-forest shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-yellow-400 hover:shadow-lg"
            >
              View Resume
              <FiArrowUpRight size={15} />
            </a>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT */}
        <div className="mt-3 border-t border-gold/20 pt-2 text-center">
          <p className="text-[10px] leading-4 text-moss sm:text-xs">
            © 2026 Om Nalawade. All rights reserved. Built with React & Tailwind CSS.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
