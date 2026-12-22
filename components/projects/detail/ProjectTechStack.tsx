import AnimatedSection
  from "./AnimatedSection";

import SectionTitle
  from "@/components/ui/SectionTitle";

interface ProjectTechStackProps {
  title: string;

  technologies: string[];

}

export default function ProjectTechStack({
  title, technologies,
}: ProjectTechStackProps) {

  return (

    <AnimatedSection>

      <section>

        <SectionTitle
          title={title}
        />

        <div
          className="
            mt-6

            flex
            flex-wrap

            gap-3
          "
        >

          {technologies.map((tech) => (

            <span
              key={tech}

              className="
                px-4
                py-2

                rounded

                bg-surface-2

                text-fg-2
              "
            >

              {tech}

            </span>

          ))}

        </div>

      </section>

    </AnimatedSection>

  );

}

