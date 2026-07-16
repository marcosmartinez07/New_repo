import TerminalWidget from "./components/terminalWidget";
import Dock from "./components/dock";
import ExperienceGrid from "./components/experience";
import ProjectsGrid from "./components/projects";
import ContactWidget from "./components/contactwidget";

export default function Home() {
  return (
    // Quitamos 'justify-between' y cambiamos 'p-24' por algo más controlado
    <main className="flex min-h-screen flex-col items-center gap-20 px-6 py-20 pb-40 ">   


      <section id="home" className="w-full max-w-4xl">
        <TerminalWidget 
          commands={[
            "connecting to Marcos Martinez's Portfolio...",
            "status: online",
            "👋Hola, soy Marcos Martinez, desarrollador backend."
          ]} 
        />
      </section>
      

      <section className="w-full max-w-6xl">
        <ExperienceGrid />
      </section>


      <section className="w-full max-w-6xl">
        <ProjectsGrid />
      </section>
      

      <section className="w-full max-w-4xl">
        <ContactWidget />
      </section>

      <Dock />  
      
    </main>
  );
}
