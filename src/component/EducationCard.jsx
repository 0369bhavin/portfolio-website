function EducationCard({ title, subtitle, showButton = false, buttonText = "View", onClick }) {
  return (
    <div className="
      w-full max-w-[520px] min-h-[300px]
      border-2 border-pink-400 rounded-2xl
      flex flex-col items-center justify-center gap-4
      bg-black animate-pulseGlow
      px-6 text-center mt-10
    ">

      {/* Title */}
      <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
        {title}
      </h1>

      {/* Subtitle */}
      <p className="text-lg sm:text-2xl text-white leading-relaxed">
        {subtitle}
      </p>

      {/* View Button (Only if needed) */}
      {showButton && (
        <button
          onClick={onClick}
          className="
            mt-4 px-6 py-2
            border border-pink-400
            text-pink-400
            rounded-full
            hover:bg-pink-400 hover:text-black
            transition duration-300
          "
        >
          {buttonText}
        </button>
      )}
    </div>
  );
}

export default EducationCard;
