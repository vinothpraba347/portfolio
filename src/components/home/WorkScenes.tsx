import { SectionHeader } from "@/components/editorial/SectionHeader";
import { ProjectScene } from "@/components/home/ProjectScene";
import { projects } from "@/data/projects";

export function WorkScenes() {
  return (
    <section id="work" className="scroll-mt-16">
      <div className="mx-auto w-full max-w-site px-5 pb-10 md:px-8">
        <SectionHeader
          eyebrow="Selected Work"
          index="03"
          title="Four production systems. One employer. Real constraints."
          lede="Enterprise healthcare applications built at Grasko Solutions. Each visual below is a representative recreation of a pattern I actually shipped — no staged screenshots."
        />
      </div>

      <div className="relative">
        {projects.map((project, index) => (
          <ProjectScene
            key={project.slug}
            project={project}
            index={index}
            total={projects.length}
          />
        ))}
      </div>
    </section>
  );
}
