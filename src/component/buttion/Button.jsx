import { FaArrowDown, FaLinkedin,FaGithub,FaWhatsapp } from "react-icons/fa";
function Button(){
return(
<div className="flex items-center gap-4 mt-10 ml-10">

  {/* Download CV Button */}
  <a 
  href="/resume.pdf" 
  download="Bhavin parmar_Resume.pdf" 
  className="inline-block"
>
  <button className="relative p-[2px] rounded-xl cursor-pointer bg-gradient-to-r from-[#f08b74] to-[#e970a7] ">
    <span className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0b0f1a] text-pink-300 font-medium">
      Download CV
      <FaArrowDown />
    </span>
  </button>
</a>

  {/* LinkedIn Button */}
  <button onClick={()=>window.open("https://www.linkedin.com/in/bhavin-parmar-804b40383/")} className="relative p-[2px] rounded-xl cursor-pointer bg-gradient-to-r from-[#f08b74] to-[#e970a7]">
    <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#0b0f1a] text-pink-300 text-xl">
      <FaLinkedin />
    </span>
  </button>

<button onClick={()=>window.open("https://github.com/0369bhavin")} className="relative p-[2px] rounded-xl cursor-pointer bg-gradient-to-r from-[#f08b74] to-[#e970a7]">
    <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#0b0f1a] text-pink-300 text-xl">
      < FaGithub/>
    </span>
  </button>

<button onClick={()=>window.open("https://api.whatsapp.com/send/?phone=917558773644&text&type=phone_number&app_absent=0")} className="relative p-[2px] rounded-xl cursor-pointer bg-gradient-to-r from-[#f08b74] to-[#e970a7]">
    <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#0b0f1a] text-pink-300 text-xl">
      <FaWhatsapp/>
    </span>
  </button>

  </div>
)
}
export default Button;