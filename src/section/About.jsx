import { motion } from "framer-motion";

export  function About() {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center px-6 md:px-16">

      {/* LEFT SIDE - Animation */}
      <div className="hidden md:flex w-1/2 justify-center items-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="w-64 h-64 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 blur-2xl"
        />
      </div>

      {/* RIGHT SIDE - About Content */}
      <div className="w-full md:w-1/2 space-y-6">

        <h1 className="text-4xl font-semibold">
          About Me
        </h1>

        <p className="text-gray-400 leading-relaxed">
          I'm Rahul, a self-driven developer focused on building modern web applications.
          I enjoy turning ideas into real-world projects using JavaScript and React.
        </p>

        <p className="text-gray-400 leading-relaxed">
          Currently, I'm improving my frontend skills and exploring backend technologies
          to become a full-stack developer.
        </p>

        <p className="text-gray-400 leading-relaxed">
          I like solving problems, learning new technologies, and continuously improving my skills.
        </p>

      </div>
    </div>
  );
}