import { motion } from 'framer-motion';
import hero from "../assets/hero.png";
export  function Home() {
  return (
    <div className="bg-gray-900 text-white min-h-screen overflow-hidden">
      
      {/* =========================================
          SECTION 1: HERO (Coder Left, Text Right)
          ========================================= */}
      <section className="min-h-screen flex items-center justify-center p-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full">
          
          {/* LEFT: Coder Animation Area */}
          <motion.div 
            initial={{ opacity: 0, x: -100 }} // Starts invisible and 100px to the left
            whileInView={{ opacity: 1, x: 0 }} // Animates to visible and original position
            transition={{ duration: 0.8 }}     // Takes 0.8 seconds
            className="flex justify-center"
          >
            {/* Replace this div with an actual image or Lottie animation later! */}
            <div className="w-80 h-80 bg-gray-800 rounded-full flex items-center justify-center border-4 border-blue-500 shadow-[0_0_50px_rgba(59,130,246,0.3)] animate-pulse">
              <span className="text-gray-400"><img src={hero} alt="hero" /></span>
            </div>
          </motion.div>

          {/* RIGHT: About You Text */}
          <motion.div 
            initial={{ opacity: 0, x: 100 }} // Starts invisible and 100px to the right
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }} // Slight delay after the image
          >
            <h2 className="text-blue-500 text-xl font-bold tracking-widest uppercase mb-2">Welcome to my world</h2>
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Rahul Gadhave</span>
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              I am a passionate Full-Stack Developer currently in my final year of Computer Engineering. I specialize in building scalable web applications using the MERN stack and crafting beautiful, responsive user interfaces.
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-full font-bold transition-all shadow-lg hover:shadow-blue-500/50" >
              View My Projects
            </button>
          </motion.div>

        </div>
      </section>


      {/* =========================================
          SECTION 2: DETAILS (Text Left, Animation Right)
          ========================================= */}
      <section className="min-h-screen flex items-center justify-center p-8 max-w-7xl mx-auto bg-gray-900">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full">
          
          {/* LEFT: More Text */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }} // Slides up from bottom
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 md:order-1" // Changes order on mobile so text is below animation
          >
            <h2 className="text-4xl font-bold mb-6">My Technical Arsenal</h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              With a strong foundation in Object-Oriented Programming and Data Structures, I write clean, efficient code. My daily tools include React.js, Tailwind CSS for styling, and Node.js for backend architecture.
            </p>
            
            {/* Simple Skills layout */}
            <div className="flex flex-wrap gap-3">
              <span className="bg-gray-800 px-4 py-2 rounded-lg text-sm text-blue-300 border border-gray-700">React.js</span>
              <span className="bg-gray-800 px-4 py-2 rounded-lg text-sm text-blue-300 border border-gray-700">Tailwind CSS</span>
              <span className="bg-gray-800 px-4 py-2 rounded-lg text-sm text-blue-300 border border-gray-700">Node.js</span>
              <span className="bg-gray-800 px-4 py-2 rounded-lg text-sm text-blue-300 border border-gray-700">MongoDB</span>
            </div>
          </motion.div>

          {/* RIGHT: Second Animation Area */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }} // Zooms in slightly
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center order-1 md:order-2"
          >
            {/* Replace this div with an actual image or Lottie animation later! */}
            <div className="w-80 h-80 bg-gray-800 rounded-xl flex items-center justify-center border border-gray-700 rotate-3 hover:rotate-0 transition-transform duration-500">
              <span className="text-gray-400">🚀 Abstract Tech Animation Here</span>
            </div>
          </motion.div>

        </div>
      </section>

    </div>
  );
}