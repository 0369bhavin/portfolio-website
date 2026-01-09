import EducationCard from"../component/EducationCard"

function Educationsection() {
  return (
    <section className="min-h-screen flex flex-col items-center bg-black">
      
      <h1 className="mt-20 mb-12 text-5xl font-bold bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
        EDUCATION 
      </h1>

      <EducationCard
        title="2025"
        subtitle="Bachelors of Science in Information Technology"
      />
<EducationCard
        title="Certifications"
        subtitle="Complete Full Stack Web Development Bootcamp | Udemy"
        showButton={true}
        buttonText="View"
        onClick={() => window.open("https://udemy-certificate.s3.amazonaws.com/image/UC-08472ffd-624b-4521-aab5-270f7c172f18.jpg")}
      />
    </section>
  );
}

export default Educationsection;
