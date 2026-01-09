import Navbar from "./component/Navbar";
import Homesection from "./sections/Homesection"
import Skillssection from "./sections/Skillssection"
import Educationsection from './sections/Educationsection'
import Projectsection from"./sections/Projectsection"

function App() {
  return (
    <>
      <Navbar />

      <section id="Home" className="min-h-screen pt-28 flex items-center  bg-gradient-to-br from-[#0b0f1a] via-[#1b1430] to-[#0b0f1a]">
        <Homesection/>
      </section>

      <section id="My Skills" className="min-h-screen flex  bg-black text-2xl justify-center ">
       <Skillssection/>
      </section>


      <section id="Project" className="min-h-screen flex  justify-center bg-gradient-to-br from-[#0b0f1a] via-[#1b1430] to-[#0b0f1a] ">
        <Projectsection/>
      </section>

      <section id="Education" className="min-h-screen flex  justify-center bg-black text-2xl">
        <Educationsection/>
      </section>
    </>
  );
}

export default App;
