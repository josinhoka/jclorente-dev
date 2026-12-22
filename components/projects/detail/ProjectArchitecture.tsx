import SectionTitle
  from "@/components/ui/SectionTitle";

import AnimatedSection
  from "./AnimatedSection";

interface ProjectArchitectureProps {
  title: string;

  architecture: string;

}

export default function ProjectArchitecture({
  title, architecture,
}: ProjectArchitectureProps) {

  return (

    <AnimatedSection>

      <section>

        <SectionTitle
          title={title}
        />

        <p
          className="
            mt-6
            text-body
            leading-8
          "
        >

          {architecture}

        </p>

      </section>

    </AnimatedSection>

  );

}

