export function Contact(){
    return(<>
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
  <div className="w-full max-w-2xl">

    <h1 className="text-4xl font-semibold text-white mb-2">
      Get in touch
    </h1>
    <p className="text-gray-400 mb-8">
      Have a project or question? I'd love to hear from you.
    </p>

    <form className="space-y-6">

      {/* Name + Email row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        <input
          type="text"
          placeholder="Name"
          className="w-full h-14 px-4 rounded-xl bg-gray-900 border border-gray-800 text-white placeholder-gray-500 focus:outline-none focus:border-white transition"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full h-14 px-4 rounded-xl bg-gray-900 border border-gray-800 text-white placeholder-gray-500 focus:outline-none focus:border-white transition"
        />

      </div>

      {/* Message */}
      <textarea
        placeholder="Message"
        rows="5"
        className="w-full p-4 rounded-xl bg-gray-900 border border-gray-800 text-white placeholder-gray-500 focus:outline-none focus:border-white transition"
      />

      {/* Button */}
      <button
        className="w-full h-14 rounded-xl bg-white text-black font-medium hover:bg-gray-200 transition"
      >
        Send Message
      </button>

    </form>
  </div>
</div>
    
    </>)
}