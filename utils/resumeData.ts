// utils/resumeData.ts
// The one-page resume, as shown on /cv-and-resume.
//
// The base text is the June 2026 resume PDF, word for word. Every edit since is
// written inline so it can be reviewed:
//
//   {+added wording+}     new text
//   {-removed wording-}   text taken out of the original
//   **bold**              bold (not itself a wording change)
//
// The page normally shows the result (additions in, removals out). Open
// /cv-and-resume?review to see every edit highlighted, with removed text struck
// through. Once the wording is settled, delete the {- -} parts and unwrap the
// {+ +} parts.

export type ResumeEntry = {
  title: string
  where?: string
  role?: string
  when?: string
  bullets?: string[]
}
export type ResumeSection =
  | { label: string; kind: 'bullets'; bullets: string[] }
  | { label: string; kind: 'entries'; entries: ResumeEntry[] }
  | { label: string; kind: 'projects'; projects: { title: string; text: string }[] }
  | { label: string; kind: 'skills'; rows: { k: string; v: string }[] }

export const RESUME = {
  name: 'Samir Ghosh',
  title: 'VIRTUAL REALITY RESEARCHER AND DEVELOPER',
  // no phone number, here or in the PDF
  contact: [
    { label: 'mail@samir.tech', href: 'mailto:mail@samir.tech' },
    { label: 'samir.tech', href: 'https://samir.tech' },
    { label: 'github: smrghsh', href: 'https://github.com/smrghsh' },
    { label: 'linkedin: vertexshader', href: 'https://www.linkedin.com/in/vertexshader' },
  ],
  tagline:
    '{+XR researcher and creative coder finishing a PhD on collaborative VR tools for scientific sensemaking. I prototype multi-user spatial interfaces with scientists, using real-time 3D graphics, gaussian splatting, and LLM integration.+}',

  sections: [
    {
      label: '{+Highlights+}',
      kind: 'bullets',
      bullets: [
        '{+**XR developer on AI War Cloud** (by Sarah Ciston), which won the **S+T+ARTS Grand Prize** of the European Commission; presented at **SIGGRAPH \'26** Spatial Storytelling+}',
        '{+**US Patent 12,700,200 B2**: Immersive Content Switching System in Web-Based Mixed Reality Applications+}',
        '{+**Sloan Foundation** funded PhD research on multi-user VR for scientific sensemaking, published at **CHI**, **DIS**, and **SIGGRAPH**+}',
      ],
    },
    {
      label: 'Education',
      kind: 'entries',
      entries: [
        {
          title: 'University of California, Santa Cruz',
          where: 'Santa Cruz, California',
          role: 'PhD in Computational Media (in progress, expected graduation 2027)',
          when: '2022 - Current',
          bullets: [
            '{+Dissertation: **Virtual Reality for Scientific Sensemaking**. Multi-user VR tools co-designed with civil engineers and marine scientists, for wildfire mitigation, coral reef restoration, and marine mammal science+}',
            '{+Built on the web (WebXR + Three.js) with custom data visualization, interface, and networking code+}',
            'Advisor: Katherine Isbister',
            'Research topics: Human Computer Interaction (HCI), Proxemics, Collaborative Sensemaking, Data Visualization, Embodied Interaction',
          ],
        },
        {
          title: 'University of Southern California',
          where: 'Los Angeles, California',
          role: 'BS Computational Linguistics + {-BS-}{+BA+} Cognitive Science',
          when: 'Class of 2018',
          bullets: [
            'Independent project to chart phonological data in virtual reality under Prof. Sandra Disner',
            'Courses: Artificial Intelligence, Cognitive Neuroscience, Advanced Logic, Information Visualization, Neurogastronomy, Psycholinguistics',
          ],
        },
      ],
    },
    {
      label: 'Experience',
      kind: 'entries',
      entries: [
        {
          title: 'SET Lab and Coastal Climate Resilience Center, UC Santa Cruz',
          where: 'Santa Cruz, California',
          role: 'Graduate Student Researcher',
          when: 'Jun 2023 - Present',
          bullets: [
            'Researches multi-user VR interfaces for scientific applications in civil engineering, marine science, and other technical domains.',
            '{+Built an XR system for wildfire resilience that uses AI to support situational awareness, with multi-user spatial interfaces and real geospatial data (Meaningful XR \'26).+}',
            'Collaboration with Soga Research Group at UC Berkeley and Coastal Climate Resilience Center at UC Santa Cruz for collaborative scientific XR prototypes',
            'Support for research from the Sloan Foundation.',
          ],
        },
        {
          title: 'Ahmanson Lab, USC Harman Academy',
          where: 'Los Angeles, California',
          role: 'Assistant Director',
          when: 'Jan 2019 - Aug 2022',
          bullets: [
            'Produced VR, AR, and installation experiences, collaborating across institutions (i.e., The Vatican, California Science Center, Library of Congress).',
            'Created and taught hands-on workshop series spanning AI, VR/AR development, computer graphics, robotics, 3D printing, and civic issues.',
            'Maintained fabrication resources for faculty/students, including 3D printing and microcontroller resources (weekly usage 100 to 250 people).',
          ],
        },
        {
          title: 'YUR Inc.',
          where: 'Los Angeles, California',
          role: 'VR Developer',
          when: 'Jul 2021 - Dec 2021',
          bullets: [
            'Specified and implemented network architecture for Unreal Engine VR app with social networking, health metrics, and account APIs.',
            'Created efficient GPU-based instanced materials for gameplay mechanics and ambient environment elements.',
            'Migrated assets, netcode, and machine learning models from Unity plugin to Unreal with XR integration and cybersecurity considerations.',
          ],
        },
        {
          title: 'Intel Corporation',
          where: 'Santa Clara, California',
          role: 'DevOps Engineering Intern',
          when: 'Summer 2016, Summer 2018',
          bullets: [
            'Implemented a real-time cybersecurity threat responder and visualization using OSSEC, Wazuh, and Elasticsearch (200k+ servers per instance).',
            'Extended a hardware-agnostic firmware service tool from CLI to a web interface using Node.js and full-stack development practices.',
            'Created real-time visualizations of server availability and update status during scheduled server farm downtime using Kibana and Python.',
          ],
        },
      ],
    },
    {
      label: 'Selected Projects',
      kind: 'projects',
      projects: [
        {
          title: 'Coral Reefs, XR, and AI',
          text: 'Ongoing project to display coral reef photogrammetry integrated with spatial AI tools in XR for restoration and awareness efforts. Uses cutting-edge gaussian splat approaches with LLM integration and embodied interface design.',
        },
        {
          title: 'AI War Cloud',
          text: 'Ars Electronica 2025 piece by Sarah Ciston that illustrates complex relations of AI technology across industry and government. Developed XR views using a bespoke rendering technique. {-Winner of the S+T+ARTS Grand Prize of the European Commission.-}{+The piece won the **S+T+ARTS Grand Prize** of the European Commission.+} Presentation at SIGGRAPH \'26 Spatial Storytelling.',
        },
        {
          title: 'Booksnake AR',
          text: 'NEH funded iOS AR app displaying assets from the Library of Congress and other archival information. Early design, software architecture, and project management contributions.',
        },
        {
          title: 'Bunker Hill VR',
          text: 'Historical recreation of 1930s downtown Los Angeles using civil engineering data. Project management, documentation, and technical contributions.',
        },
      ],
    },
    {
      label: 'Skills',
      kind: 'skills',
      rows: [
        {
          k: '{-Development, Programming-}{+XR & real-time 3D+}',
          v: 'JavaScript (WebXR + Three.js), {-GLSL, Python, -}C# (Unity), C++ (Unreal Engine){+, Apple Vision Pro+}',
        },
        { k: '{+Graphics+}', v: '{+GLSL shaders, real-time rendering, GPU instancing, custom rendering techniques+}' },
        { k: '{+3D capture & neural rendering+}', v: '{+Gaussian splatting, photogrammetry+}' },
        { k: '{+AI+}', v: '{+LLM integration in XR interfaces, AI motion-capture pipelines, AI-assisted development+}' },
        { k: '{+Multi-user+}', v: '{+Networked multi-user XR, real-time collaboration+}' },
        {
          k: '{-Design Methods-}{+Prototyping & research+}',
          v: '{+Rapid prototyping, +}VR Mockups, Interface Prototyping, User Research, Co-Design, Research-through-Design{+,+} Qualitative and Quantitative Methods',
        },
        { k: '{+Physical computing+}', v: '{+Microcontrollers, projection mapping, interactive installations+}' },
        { k: '{+Also+}', v: '{+Python, Node.js+}' },
      ],
    },
  ] as ResumeSection[],
}
