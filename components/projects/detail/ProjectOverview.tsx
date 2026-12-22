import SectionTitle
  from "@/components/ui/SectionTitle";

import AnimatedSection
  from "./AnimatedSection";

interface ProjectOverviewProps {
  title: string;

  description: string;

}

export default function ProjectOverview({
  title, description,
}: ProjectOverviewProps) {

  return (

    <AnimatedSection>

      <section
        className="
          mb-12
        "
      >

        <SectionTitle
          title={title}
        />

        <p
          className="
            mt-6
            text-body
            text-lg
            leading-8
          "
        >

          {description}

        </p>

      </section>

    </AnimatedSection>

  );

}