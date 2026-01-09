import Button from "../component/buttion/Button";

function Homesection() {
  return (
    <section className="relative min-h-screen flex flex-col lg:flex-row items-center justify-center px-6 lg:px-20 bg-transparent overflow-hidden">
      
      
      

      {/* 🔹 Left Content */}
      <div className="relative z-10 max-w-xl text-center lg:text-left">
        <h1 className="text-white text-2xl sm:text-3xl mb- 20">
          I Am Bhavin
        </h1>

        <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-[#f08b74] to-[#e970a7] bg-clip-text text-transparent">
          Passionate Front End Web Developer <br className="hidden sm:block" />
          Designer
        </h1>

        <p className="text-white text-base sm:text-lg mt-6 leading-relaxed">
          I design and develop modern web experiences with a strong focus on UI/UX and performance.
          <br className="hidden sm:block" />
          I enjoy creating responsive designs and improving user experiences through clean code.
          <br className="hidden sm:block" />
          My goal is to build engaging, accessible, and impactful digital products.
        </p>

        <div className="flex justify-center lg:justify-start mt-8">
          <Button />
        </div>
      </div>

      {/* 🧑 Profile Image */}
      <div
  className="
    relative z-10
    w-[160px] h-[190px]      /* mobile */
    sm:w-[220px] sm:h-[260px] /* tablets */
    lg:w-[410px] lg:h-[460px] /* desktop */
    rounded-full
    overflow-hidden
    ml-24
    mt-10
    border-4 border-pink-400
    shadow-lg
    animate-pulseGlow
  "
>
  <img
    src="/bhavin.jpeg"
    alt="Bhavin"
    className="w-full h-full object-cover object-[50%_30%]"
  />
</div>


     


    </section>
  );
}

export default Homesection;
