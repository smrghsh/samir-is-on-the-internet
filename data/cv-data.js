/* ============================================================
   Samir Ghosh — CV content + shared render helpers
   One source of truth shared by all four design versions.
   All wording is kept verbatim from the source CV.
   ============================================================ */
(function () {
  // bold the CV owner's name wherever it appears in an author list
  const ME = "Samir Ghosh";
  function authors(str) {
    return str.split(ME).join('<strong class="me">' + ME + "</strong>");
  }

  const CV = {
    name: "Samir Ghosh",
    updated: "Updated December 2026",
    contact: [
      {
        label: "Email",
        value: "samir.ghosh@ucsc.edu",
        href: "mailto:samir.ghosh@ucsc.edu",
      },
      { label: "Web", value: "samir.tech", href: "https://samir.tech" },
      {
        label: "GitHub",
        value: "github.com/smrghsh",
        href: "https://github.com/smrghsh",
      },
      {
        label: "ORCID",
        value: "0009-0004-4575-4954",
        href: "https://orcid.org/0009-0004-4575-4954",
      },
    ],

    sections: [
      /* ---------------- EDUCATION ---------------- */
      {
        key: "education",
        label: "Education",
        type: "entry",
        items: [
          {
            title: "University of California, Santa Cruz",
            when: "Santa Cruz, California",
            lines: [
              "PhD Candidate in Computational Media <span class='dot'>·</span> 2022 – <em>Present</em>",
              "Advisor: Katherine Isbister",
              "<em>Expected graduation: May 2027</em>",
            ],
          },
          {
            title: "University of Southern California",
            when: "Los Angeles, California",
            lines: [
              "BS in Computational Linguistics <span class='dot'>·</span> 2018",
              "BA in Cognitive Science",
            ],
          },
        ],
      },

      /* ---------------- SELECTED PROJECTS ---------------- */
      {
        key: "projects",
        label: "Selected Projects",
        type: "entry",
        items: [
          {
            title: "Virtual Reality for Scientific Sensemaking",
            lines: [
              "Multi-year research program in collaboration with civil engineers, marine scientists, and other technical domains to explore how collaborative XR tools can augment the scientific sensemaking process. Supported by the Sloan Foundation.",
            ],
          },
          {
            title: "AI War Cloud",
            award: true,
            href: "https://ars.electronica.art/panic/en/view/inside-the-ai-war-cloud-22638ddb450c81db89adde611f37652a/",
            lines: [
              "Ars Electronica 2025 piece by Sarah Ciston that illustrates complex relations of AI technology across industry and government. Developed XR views using a bespoke rendering technique, presented at SIGGRAPH Spatial Storytelling 2026. Winner of the S+T+ARTS Grand Prize of the European Commission.",
            ],
          },
          {
            title: "Booksnake AR",
            href: "https://booksnake.app/",
            lines: [
              "NEH funded iOS AR app displaying assets from the Library of Congress and other archival information. Early design, software architecture, and project management contributions.",
            ],
          },
          {
            title: "Bunker Hill VR",
            href: "https://polymathic.usc.edu/ahmanson-lab/historic-bunker-hill-3d-experience",
            lines: [
              "Historical recreation of 1930s downtown Los Angeles using civil engineering data. Project management, documentation, and technical contributions.",
            ],
          },
          {
            title: "Bodyscape",
            href: "https://behnazfarahi.com/bodyscape/",
            lines: [
              "Internationally exhibited (e.g. SIGGRAPH, Ars Electronica) wearable technology fashion piece by Behnaz Farahi. Contributions in gait responsive algorithms, circuit design, safety systems, and generative design.",
            ],
          },
        ],
      },

      /* ---------------- HONORS ---------------- */
      {
        key: "honors",
        label: "Honors & Scholarships",
        type: "compact",
        items: [
          { title: "Dean's Travel Grant", when: "2025" },
          { title: "Finalist, UC Santa Cruz Grad Slam", when: "2023" },
          { title: "Regents Fellowship", when: "2023" },
          { title: "CITRIS Tech For Good Award", when: "2022" },
          { title: "Dean's Fellowship", when: "2022" },
        ],
      },

      /* ---------------- PATENTS ---------------- */
      {
        key: "patents",
        label: "Patents",
        type: "pub",
        items: [
          {
            title:
              "Immersive Content Switching System in Web-Based Mixed Reality Applications",
            authors: authors("Samir Ghosh, Blair Chapman, and Leo Dastur"),
            venue: "US Patent 12,700,200 B2",
            when: "2026",
          },
        ],
      },

      /* ---------------- PUBLICATIONS ---------------- */
      {
        key: "publications",
        label: "Publications",
        type: "pub",
        items: [
          {
            title: "AI WAR CLOUD DATABASE",
            href: "https://dl.acm.org/doi/10.1145/3799822.3812462",
            authors: authors("Samir Ghosh and Sarah Ciston"),
            venue: "SIGGRAPH Spatial Storytelling '26",
            when: "10.1145/3799822.3812462",
          },
          {
            title:
              "Designing Shared Virtual Reality Sensemaking Tools for Wildfire Mitigation",
            award: true,
            authors: authors(
              "Samir Ghosh, Maryann Godje, Charles Lesser, Yanglan Wang, Paola Lorusso, Kenichi Soga, Joshua McVeigh-Schultz, and Katherine Isbister",
            ),
            venue: "Meaningful XR '26",
            when: "DOI pending",
          },
          {
            title:
              "Diving in a Coral Reef: Collaborative XR Exploration of Reef Restoration using Gaussian Splats",
            authors: authors(
              "Samir Ghosh, Erik Chao, Christopher Lowrie, Will Gislason, Michael Beck, Joshua McVeigh-Schultz, and Katherine Isbister",
            ),
            venue: "Meaningful XR '26 Demo",
            when: "DOI pending",
          },
          {
            title:
              "“Let's Jump into More Creative Avatars and Take this Brainstorm to the Flying Platform:” Playful Prototypes of VR Meeting Support Tools",
            href: "https://dl.acm.org/doi/abs/10.1145/3715336.3735421",
            authors: authors(
              "Anya Osborne, Joshua McVeigh-Schultz, Alexandra Leeds, George Butler, Samir Ghosh, and Katherine Isbister",
            ),
            venue: "DIS 2025",
            when: "10.1145/3715336.3735421",
          },
          {
            title:
              "Introducing Booksnake: A Scholarly App for Transforming Existing Digitized Archival Materials into Life-Size Virtual Objects for Embodied Interaction in Physical Space, using IIIF and Augmented Reality",
            href: "https://doi.org/10.63744/eregdwcvq7jn",
            authors: authors(
              "Sean Fraga, Christy Ye, Henry Huang, Zack Sai, Michael Hughes, April Yao, and Samir Ghosh",
            ),
            venue: "Digital Humanities Quarterly 19(1)",
            when: "10.63744/eregdwcvq7jn",
          },
          {
            title:
              "Purposeful XR: Affordances, Challenges, and Speculations for an Ethical Future",
            authors: authors(
              "Elizabeth Childs, Samir Ghosh, Sebastian Cmentowski, Andrea Cuadra, Rabindra Ratan",
            ),
            venue: "CHI EA '25",
            href: "https://dl.acm.org/doi/10.1145/3706599.3706739",
            when: "10.1145/3706599.3706739",
          },
          {
            title:
              "Designing Shared VR Tools for Spatial Scientific Sensemaking About Wildfire Evacuation",
            href: "https://dl.acm.org/doi/10.1145/3613905.3650819",
            authors: authors(
              "Samir Ghosh, Yuhui Wang, William Zhou, Kelly Lin, Joshua McVeigh-Schultz, and Katherine Isbister.",
            ),
            venue: "CHI EA '24",
            when: "10.1145/3613905.3650819",
          },
          {
            title:
              "Eye Ball: Gazing as a Dilemma in a Competitive Virtual Reality Game",
            href: "https://dl.acm.org/doi/10.1145/3613905.3650876",
            authors: authors(
              "Michael Lankes, Samir Ghosh, Charles Bishop Lesser, and Katherine Isbister.",
            ),
            venue: "CHI EA '24",
            when: "10.1145/3613905.3650876",
          },
          {
            title:
              "The Cuteness Factor: An Interpretive Framework for Artists, Designers and Engineers",
            href: "https://dl.acm.org/doi/10.1145/3563657.3596035",
            authors: authors(
              "Angela Y.H. Fan, Chen Ji, Ella Dagan, Samir Ghosh, Yuhui Wang, Katherine Isbister.",
            ),
            venue: "DIS 2023",
            when: "10.1145/3563657.3596035",
          },
        ],
      },

      /* ---------------- WORKSHOP PAPERS ---------------- */
      {
        key: "workshops",
        label: "Workshop Papers",
        type: "pub",
        items: [
          {
            title:
              "Brahma: an Open Source Library for Cross-platform Social XR and Scientific Visualization",
            href: "https://ceur-ws.org/Vol-4226/paper29.pdf",
            authors: authors(
              "Samir Ghosh, Joshua McVeigh-Schultz, and Katherine Isbister",
            ),
            venue:
              "Social Augmentation through XR Technologies Workshop, CHI '26",
          },
          {
            title:
              "Designing Interaction Approaches for Shared Sensemaking in XR",
            href: "https://drive.google.com/file/d/1UALCdkPR_gW0UZlTYTc3yk-H2tHcswsh/view",
            authors: authors(
              "Samir Ghosh, Joshua McVeigh-Schultz, and Katherine Isbister.",
            ),
            venue: "Sensemaking Workshop, CHI '24",
          },
          {
            title:
              "Social Physiological Data Awareness in Collocated Mixed Reality Movement",
            authors: authors(
              "Samir Ghosh, Charles Lesser, Kaia Rae Schweig, Sofia De La Vega Mireles, and Katherine Isbister.",
            ),
            venue: "PhysioCHI Workshop, CHI '24",
          },
          {
            title:
              "Revealing Aspects of Hawai'i Tourism Using Situated Augmented Reality",
            href: "https://arxiv.org/abs/2404.15610",
            authors: authors("Karen Abe, Jules Park, and Samir Ghosh"),
            venue: "With or Without Permission Workshop, CHI '24",
          },
          {
            title:
              "Designing a mixed-initiative multi-user VR interface for wildfire mitigation",
            href: "https://tr.soe.ucsc.edu/sites/default/files/technical-reports/UCSC-SOE-23-06.pdf",
            authors: authors(
              "Samir Ghosh, Yanglan Wang, Kecheng Cheng, Anthony Angeles, Andrew Moskovich, Kenichi Soga, and Katherine Isbister.",
            ),
            venue: "HCI for Climate Change Workshop, CHI 2023",
          },
        ],
      },

      /* ---------------- RESEARCH POSITIONS ---------------- */
      {
        key: "positions",
        label: "Research Positions",
        type: "entry",
        items: [
          {
            title: "Graduate Student Researcher, UC Santa Cruz",
            when: "Jun 2025 – Present",
            lines: [
              "Coastal Climate Resilience Center and UC Santa Cruz Visualization Lab",
            ],
          },
          {
            title: "Graduate Student Researcher, UC Santa Cruz",
            when: "Jun 2025 – Present",
            lines: ["Catalyst Program, UC Open Source Program Office"],
          },
          {
            title: "Visiting Scholar, Blekinge Institute of Technology",
            when: "May 2025 – Jun 2025",
            lines: ["HINTS Project, Department of Computer Science"],
          },
          {
            title: "Graduate Student Researcher, UC Santa Cruz",
            when: "Jun 2023 – Apr 2025",
            lines: [
              "Virtual Reality for Scientific Sensemaking, Social Emotional Technology Lab",
              "Supported by the <a href='https://sloan.org/grant-detail/10437' target='_blank' rel='noopener'>Sloan Foundation</a>",
            ],
          },
        ],
      },

      /* ---------------- INDUSTRY ---------------- */
      {
        key: "industry",
        label: "Industry Experience",
        type: "entry",
        items: [
          {
            title: "Ahmanson Lab",
            when: "Los Angeles, California",
            lines: [
              "USC Harman Academy",
              "Assistant Director <span class='dot'>·</span> Jan 2019 – Aug 2022",
            ],
          },
          {
            title: "YUR Inc.",
            when: "Los Angeles, California",
            lines: [
              "VR Developer <span class='dot'>·</span> Jul 2021 – Dec 2021",
            ],
          },
          {
            title: "Intel Corporation",
            when: "Santa Clara, California",
            lines: [
              "Intern <span class='dot'>·</span> Summer 2016, Summer 2018, Fall 2018",
            ],
          },
          {
            title: "Enlighted Inc.",
            when: "Sunnyvale, California",
            lines: ["Intern <span class='dot'>·</span> Summer 2014"],
          },
        ],
      },

      /* ---------------- TEACHING ---------------- */
      {
        key: "teaching",
        label: "Teaching",
        type: "entry",
        items: [
          {
            title: "Teaching Assistant, UC Santa Cruz",
            when: "Winter 2023",
            lines: ["CMPM 115: Lead By Design"],
          },
        ],
      },

      /* ---------------- TALKS ---------------- */
      {
        key: "talks",
        label: "Seminars, Talks & Tutorials",
        type: "talk",
        items: [
          {
            title: "Seals, Proteins, and Wildfires",
            when: "May 2026",
            sub: "Lightning Talk, Questioning Reality '26 (QR'26)",
          },
          {
            title: "A Career in VR + Coding and Art Workshop",
            when: "Jan 2026",
            sub: "Bullis Charter School, Los Altos, California",
          },
          {
            title: "Virtual Reality and Scientific Sensemaking",
            when: "Jun 2025",
            sub: "Department of Industrial Design, TU Eindhoven, Netherlands",
          },
          {
            title: "Virtual Reality and Scientific Sensemaking",
            when: "Jun 2025",
            sub: "German Aerospace Agency (DLR), Braunschweig, Germany",
          },
          {
            title: "Virtual Reality and Scientific Sensemaking",
            when: "May 2025",
            sub: "Department of Computer Science, Blekinge Institute of Technology, Sweden",
          },
          {
            title: "Revisiting the for Loop",
            when: "Nov 2023",
            sub: "Slugworks, UC Santa Cruz",
          },
          {
            title: "A Career in HCI and VR",
            when: "Oct 2023",
            sub: "Cognitive Science Student Association, UC Santa Cruz",
          },
          {
            title: "Generative Art in Virtual Reality Using p5js",
            when: "Jun 2023",
            sub: "Digital Arts and New Media, UC Santa Cruz",
          },
          {
            title: "Wildfires in Virtual Reality",
            when: "Mar 2023",
            sub: "UC Santa Cruz Grad Slam, Kuumbwa Jazz Center",
          },
          {
            title: "Multi-user VR Workshop",
            when: "Feb 2023",
            sub: "Digital Arts and New Media, UC Santa Cruz",
          },
          {
            title: "Surveillance and the Attention Economy",
            when: "Mar 2022",
            sub: "Polymathic Making Workshops, Ahmanson Lab at USC",
          },
          {
            title: "Computational Art",
            when: "Feb 2022",
            sub: "Polymathic Making Workshops, Ahmanson Lab at USC",
          },
          {
            title: "WebRTC, WebGL, and other web protocols",
            when: "Jan 2022",
            sub: "Polymathic Making Workshops, Ahmanson Lab at USC",
          },
          {
            title: "Techniques with Graphics Code",
            when: "Sep – Oct 2021",
            sub: "Emergent Technology Series, Ahmanson Lab at USC",
          },
          {
            title: "VR Web Development",
            when: "Sep – Oct 2021",
            sub: "Emergent Technology Series, Ahmanson Lab at USC",
          },
          {
            title: "Object Recognition, Privacy Rights, and Data Collection",
            when: "Sep 2021",
            sub: "Polymathic Making Workshops, Ahmanson Lab at USC",
          },
          {
            title: "Sensors, Lights, and Motors",
            when: "Sep 2021",
            sub: "Polymathic Making Workshops, Ahmanson Lab at USC",
          },
          {
            title: "3D Modeling Basics",
            when: "Sep 2021",
            sub: "Polymathic Making Workshops, Ahmanson Lab at USC",
          },
          {
            title: "Glitch + D3.js",
            when: "Oct 2020",
            sub: "Generative art-a-thons, Ahmanson Lab at USC",
          },
          {
            title: "VR with Mozilla Hubs",
            when: "Oct 2020",
            sub: "Generative art-a-thons, Ahmanson Lab at USC",
          },
          {
            title: "p5js",
            when: "Sep 2020",
            sub: "Generative art-a-thons, Ahmanson Lab at USC",
          },
          {
            title: "Applied Neural Networks",
            when: "Apr 2020",
            sub: "Polymathic Making Workshops, Ahmanson Lab at USC",
          },
          {
            title: "Introduction to Creative Code",
            when: "Apr 2020",
            sub: "Polymathic Making Workshops, Ahmanson Lab at USC",
          },
          {
            title: "STEM Speaker Series",
            when: "Mar 2020",
            sub: "Katherine Johnson STEM Academy",
          },
          {
            title: "Deepfake Detection",
            when: "Mar 2020",
            sub: "Polymathic Making Workshops, Ahmanson Lab at USC",
          },
          {
            title: "Practical Arduino",
            when: "Mar 2020",
            sub: "Polymathic Making Workshops, Ahmanson Lab at USC",
          },
          {
            title: "Data Surveillance and Digital Rights",
            when: "Feb 2020",
            sub: "Polymathic Making Workshops, Ahmanson Lab at USC",
          },
          {
            title: "Introduction to 3D Printing and the Makerbot Replicator",
            when: "Feb 2020",
            sub: "Polymathic Making Workshops, Ahmanson Lab at USC",
          },
          {
            title: "WebVR",
            when: "Nov 2019",
            sub: "Polymathic Making Workshops, Ahmanson Lab at USC",
          },
          {
            title: "Wearable Technology",
            when: "Oct 2019",
            sub: "Polymathic Making Workshops, Ahmanson Lab at USC",
          },
          {
            title: "Get Your Own Climate Data",
            when: "Oct 2019",
            sub: "Polymathic Making Workshops, Ahmanson Lab at USC",
          },
          {
            title: "Introduction to 3D Printing and the Makerbot Replicator",
            when: "Sep 2019",
            sub: "Polymathic Making Workshops, Ahmanson Lab at USC",
          },
          {
            title: "Practical Arduino",
            when: "Sep 2019",
            sub: "Polymathic Making Workshops, Ahmanson Lab at USC",
          },
          {
            title: "Promise and Peril of Algorithmic Living",
            when: "Apr 2018",
            sub: "USC Visions and Voices",
          },
        ],
      },

      /* ---------------- SERVICE ---------------- */
      {
        key: "service",
        label: "Service",
        type: "entry",
        items: [
          {
            title: "Google Summer of Code",
            when: "Summer 2025",
            lines: [
              "Mentor <span class='dot'>·</span> <em>UC Open Source Program Office</em>",
            ],
          },
          {
            title: "Creative Code Collective",
            href: "https://creativecodecollective.github.io/",
            when: "2023 – Present",
            lines: ["Community Lead"],
          },
          {
            title: "Committee for Planning and Budget",
            when: "2023 – Present",
            lines: [
              "Graduate Representative <span class='dot'>·</span> <em>Academic Senate, UC Santa Cruz</em>",
            ],
          },
          {
            title: "MIT Reality Hack",
            href: "https://www.mitrealityhack.com/",
            when: "2025",
            lines: ["Mentor"],
          },
          {
            title: "ACM Halfway to the Future Symposium 2024",
            href: "https://www.halfwaytothefuture.net/2024/",
            when: "2023 – 2024",
            lines: ["Social Media Chair"],
          },
          {
            title: "Google Summer of Code",
            href: "https://github.com/smrghsh/GSOC22",
            when: "Summer 2022",
            lines: [
              "Mentee, Contributor <span class='dot'>·</span> <em>Processing Foundation</em>",
            ],
          },
          {
            title: "Corpus Callosum (Student Org.)",
            when: "Fall 2015 – Spring 2018",
            lines: [
              "Technical Director <span class='dot'>·</span> <em>Viterbi School of Engineering, USC</em>",
            ],
          },
        ],
      },

      /* ---------------- PERSONAL ---------------- */
      {
        key: "personal",
        label: "Personal Information",
        type: "kv",
        items: [
          { k: "Citizenship", v: "USA" },
          {
            k: "Languages",
            v: "English (native), French (proficient), Korean (basic), Bengali (basic)",
          },
          {
            k: "Email",
            v: "<a href='mailto:samir.ghosh@ucsc.edu'>samir.ghosh@ucsc.edu</a>",
          },
          {
            k: "Website / Portfolio",
            v: "<a href='https://samir.tech' target='_blank' rel='noopener'>samir.tech</a>",
          },
          { k: "Interests", v: "Dance, yoga, creative code" },
        ],
      },
    ],
  };

  /* ---------------- shared renderers ---------------- */
  const TROPHY_SVG =
    `<svg class="e-award" viewBox="0 0 1200 1200" aria-label="Award" role="img" fill="currentColor">` +
    `<title>Award</title>` +
    `<path fill-rule="evenodd" d="m836.47 565.43c-42.82 78.77-95.664 136.42-154.32 164.58-10.965 17.281-26.516 47.039-26.516 76.797 0 29.449 15.227 58.895 26.168 76.254 54.805 26.742 94.348 79.516 102.21 142.04h47.797c32.008 0 57.957 25.785 57.957 57.449v57.445h-579.55v-57.445c0-31.727 26.027-57.449 57.957-57.449h47.797c7.8672-62.527 47.41-115.3 102.21-142.04 10.941-17.359 26.168-46.805 26.168-76.254 0-29.758-15.551-59.516-26.516-76.797-58.652-28.164-111.5-85.812-154.32-164.58-62.453 2.0586-133.52-26.578-190.07-82.629-92.176-91.367-110.86-220.99-41.723-289.52 31.551-31.273 75.938-44.418 123.64-40.781-2.0469-30.258-3.1016-61.137-3.1016-92.504h695.45c0 31.367-1.0547 62.246-3.1016 92.504 47.699-3.6367 92.086 9.5078 123.64 40.781 69.133 68.527 50.453 198.15-41.723 289.52-56.547 56.051-127.62 84.688-190.07 82.629zm-574.48-342.96c-33.219-5.2578-62.758 1.4102-81.07 19.562-38.398 38.062-25.863 125.03 41.723 192.02 33.598 33.301 72.172 53.121 107.19 59.957-31.992-78.18-55.527-170.52-67.84-271.54zm608.19 271.54c35.016-6.8359 73.59-26.656 107.19-59.957 67.586-66.996 80.121-153.96 41.723-192.02-18.312-18.152-47.852-24.82-81.07-19.562-12.312 101.02-35.848 193.36-67.84 271.54z"/>` +
    `</svg>`;
  function linkTitle(it) {
    const award = it.award ? ` ${TROPHY_SVG}` : "";
    if (it.href)
      return `<a class="e-title-link" href="${it.href}" target="_blank" rel="noopener">${it.title}</a>${award}`;
    return `${it.title}${award}`;
  }
  function topRow(it) {
    return (
      `<div class="e-top"><h3 class="e-title">${linkTitle(it)}</h3>` +
      (it.when ? `<span class="e-when">${it.when}</span>` : "") +
      `</div>`
    );
  }
  const renderers = {
    entry(it) {
      const lines = (it.lines || [])
        .map((l) => `<p class="e-line">${l}</p>`)
        .join("");
      return `<article class="e">${topRow(it)}${lines}</article>`;
    },
    compact(it) {
      return `<article class="e e-compact">${topRow(it)}</article>`;
    },
    pub(it) {
      return (
        `<article class="e e-pub">${topRow(it)}` +
        `<p class="e-authors">${it.authors}</p>` +
        `<p class="e-venue">${it.venue}</p></article>`
      );
    },
    talk(it) {
      return (
        `<article class="e e-talk">${topRow(it)}` +
        (it.sub ? `<p class="e-line e-venue">${it.sub}</p>` : "") +
        `</article>`
      );
    },
    kv(it) {
      return `<p class="kv"><span class="kv-k">${it.k}</span><span class="kv-v">${it.v}</span></p>`;
    },
  };

  CV.sectionBody = function (s) {
    const r = renderers[s.type] || renderers.entry;
    return s.items.map(r).join("");
  };

  // Build all sections as <section><h2 class="sec-label">…</h2><div class="sec-body">…</div></section>
  // opts.skip = array of section keys to omit (e.g. when the sidebar already shows them)
  CV.sectionsMarkup = function (opts) {
    opts = opts || {};
    const skip = opts.skip || [];
    return CV.sections
      .filter((s) => skip.indexOf(s.key) === -1)
      .map(
        (s) => `<section class="sec sec--${s.key}" id="sec-${s.key}">
        <h2 class="sec-label">${s.label}</h2>
        <div class="sec-body">${CV.sectionBody(s)}</div>
      </section>`,
      )
      .join("");
  };

  CV.contactMarkup = function (sep) {
    sep = sep || '<span class="c-sep">/</span>';
    return CV.contact
      .map(
        (c) =>
          `<span class="c-item">${c.href ? `<a href="${c.href}"${c.href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${c.value}</a>` : c.value}</span>`,
      )
      .join(sep);
  };

  window.CV = CV;
})();
