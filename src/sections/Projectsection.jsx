import Projectcard from "../component/Projectcard";
import { projectsData } from "../data/Project"

function Projectsection() {
  return (
    <section id="Project" className="min-h-screen  py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="mb-16 text-center text-5xl font-bold bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
          PROJECT
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project) => (
            <Projectcard
              key={project.id}
              number={project.id}
              title={project.title}
              description={project.description}
              link={project.link}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projectsection;