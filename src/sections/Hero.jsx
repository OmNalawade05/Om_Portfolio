
import { ArrowDown, Download } from "lucide-react";
import { motion } from "motion/react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import profileImage from "../assets/images/profile.jpeg";

function Hero() {
  const slideLeft = {
    hidden: { opacity: 0, x: -70 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const slideRight = {
    hidden: { opacity: 0, x: 70 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const slideUp = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  // Smooth and subtle floating animation
  const floatTransition = {
    duration: 5,
    repeat: Infinity,
    ease: "easeInOut",
  };

  return (
    <section
      id="home"
      className="max-w-[1240px] mx-auto px-5 lg:px-8 py-16 lg:py-8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        {/* LEFT CONTENT */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6">

          {/* Availability Badges */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap gap-3"
          >
            <span className="bg-gold/30 text-forest rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider">
              <span style={{ color: "green" }}>●</span> Available for Work
            </span>

            <span className="bg-muted rounded-full px-4 py-2 text-xs font-semibold">
              Summer 2027 Grad
            </span>
          </motion.div>

          {/* Heading */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.15 }}
          >
            <h1 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl text-forest leading-tight">
              Software <br />

              <span className="relative inline-block">
                <span className="relative z-10">
                  Developer
                </span>

                <span className="absolute bottom-2 left-0 w-full h-4 bg-gold -z-0 -rotate-1 rounded-md" />
              </span>

              <br />
            </h1>

            <h2 className="font-display text-xl font-bold text-moss mt-4">
              Building Digital Solutions Through
              Code & Creativity.
            </h2>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={slideLeft}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.3 }}
            className="text-moss text-lg leading-8 max-w-xl"
          >
            Hello! I'm Om Nalawade, a Computer Science
            and Business Systems student passionate
            about software development, full-stack
            architectures, and algorithmic problem-solving.
            I build resilient, user-first applications
            bridging business requirements with clean
            engineering.
          </motion.p>

          {/* CTA BUTTONS */}
          <motion.div
            variants={slideUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.45 }}
            className="flex flex-wrap gap-4"
          >
            <motion.a
              href="#featured-projects"
              animate={{ y: [0, -7, 0] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={{ scale: 1.06 }}
              className="bg-forest text-cream px-6 py-4 rounded-full font-semibold flex gap-3 items-center transition shadow-lg"
            >
              Explore My Projects
              <ArrowDown size={18} />
            </motion.a>

            <motion.a
              href="/resume.pdf"
              download="Om_Nalawade_Resume.pdf"
              animate={{ y: [0, -7, 0] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.4,
              }}
              whileHover={{ scale: 1.06 }}
              className="bg-gold text-forest px-6 py-4 rounded-full font-bold flex gap-3 items-center transition"
            >
              <Download size={18} />
              Download Resume
            </motion.a>
          </motion.div>

          {/* CREDENTIALS */}
          <motion.div
            variants={slideUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-5 pt-5 text-sm text-moss"
          >
            <span>🎓 B.Tech CSBS @ KIT Kolhapur</span>
            <span>⌘ Full-Stack & ML Systems</span>
          </motion.div>
        </div>

        {/* RIGHT PROFILE COMPOSITION */}
        <motion.div
          variants={slideRight}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
          className="lg:col-span-5 flex justify-center items-center"
        >
          <div className="relative w-full max-w-[420px] aspect-square flex items-center justify-center">

            
            {/* Yellow Circle with Glow */}
<motion.div
  animate={{ scale: [1, 1.04, 1] }}
  transition={{
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  className="absolute w-[82%] h-[82%] rounded-full bg-gradient-to-tr from-gold to-yellow-200 shadow-[0_0_75px_rgba(250,204,21,0.55)]"
/>

            {/* Outer Ring */}
            <div className="absolute w-[94%] h-[94%] rounded-full border-2 border-gold/30" />

            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.35 }}
              className="relative z-10 w-[88%] h-[88%] rounded-full overflow-hidden shadow-2xl"
            >
              <img
                src={profileImage}
                alt="Om Nalawade"
                className="w-full h-full object-cover object-top hover:scale-110 transition duration-500"
              />
            </motion.div>

            {/* RESUME - TOP LEFT BORDER */}
            <motion.a
              href="/resume.pdf"
              download="Om_Nalawade_Resume.pdf"
              aria-label="Download Resume"
              animate={{ y: [0, -7, 0] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={{ scale: 1.06 }}
              className="absolute top-[4%] left-[1%] z-20 bg-white px-4 py-3 rounded-2xl shadow-lg flex items-center gap-2 font-bold text-sm text-forest will-change-transform"
            >
              <Download size={21} className="text-gold" />
              Resume
            </motion.a>

            {/* GITHUB - TOP RIGHT BORDER */}
            <motion.a
              href="https://github.com/OmNalawade05"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              animate={{ y: [0, -7, 0] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={{ scale: 1.06 }}
              className="absolute top-[21%] right-[-13%] z-20 bg-forest text-white px-4 py-3 rounded-2xl shadow-lg flex items-center gap-2 font-bold text-sm will-change-transform"
            >
              <FaGithub size={22} />
              GitHub
            </motion.a>

            {/* LINKEDIN - BOTTOM LEFT BORDER */}
            <motion.a
              href="https://www.linkedin.com/in/om-nalawade-b944822b0?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              animate={{ y: [0, -7, 0] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={{ scale: 1.06 }}
              className="absolute bottom-[21%] left-[-13%] z-20 bg-white px-4 py-3 rounded-2xl shadow-lg flex items-center gap-2 font-bold text-sm text-forest will-change-transform"
            >
              <FaLinkedinIn size={22} className="text-[#0A66C2]" />
              LinkedIn
            </motion.a>

            {/* GMAIL - BOTTOM RIGHT BORDER */}
            <motion.a
              href="mailto:omnalawade.24@gmail.com"
              aria-label="Send Email"
              animate={{ y: [0, -7, 0] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={{ scale: 1.06 }}
              className="absolute bottom-[4%] right-[1%] z-20 bg-white px-4 py-3 rounded-2xl shadow-lg flex items-center gap-2 font-bold text-sm text-forest will-change-transform"
            >
              <SiGmail size={22} color="#EA4335" />
              Gmail
            </motion.a>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;
