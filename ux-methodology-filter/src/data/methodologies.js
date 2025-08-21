export const methodologies = [
  {
    id: "design-thinking",
    name: "Design Thinking",
    description: "A human-centered approach to innovation that follows five phases: empathize, define, ideate, prototype, and test. It emphasizes understanding user needs deeply before generating creative solutions. This methodology encourages iterative problem-solving and cross-functional collaboration.",
    filters: {
      maturity: ["Beginner", "Intermediate", "Advanced"],
      timeline: ["1-3 months", "3-6 months"],
      teamSize: ["Medium", "Large"],
      projectPhase: ["Discovery/Research", "Design/Ideation", "Development/Build", "Evaluation/Testing"],
      primaryGoal: ["Problem Solving", "Innovation"],
      organizationalStructure: ["Startup/Agile", "Traditional/Waterfall", "Hybrid", "Remote/Distributed"],
      budget: ["Moderate", "Substantial"],
      userAccess: ["Good access", "Embedded with users"],
      riskTolerance: ["Moderate risk", "High risk"],
      stakeholderInvolvement: ["Collaborative", "Co-creation"]
    }
  },
  {
    id: "human-centered-design",
    name: "Human-Centered Design (HCD)",
    description: "A design philosophy that prioritizes understanding users' needs, behaviors, and contexts throughout the entire design process. It involves extensive user research and continuous validation to ensure solutions truly serve human needs. HCD emphasizes empathy and user involvement at every stage of development.",
    filters: {
      maturity: ["Beginner", "Intermediate", "Advanced", "Expert"],
      timeline: ["3-6 months", "6+ months"],
      teamSize: ["Medium", "Large"],
      projectPhase: ["Discovery/Research", "Design/Ideation", "Evaluation/Testing"],
      primaryGoal: ["User Research", "Problem Solving"],
      organizationalStructure: ["Startup/Agile", "Traditional/Waterfall", "Hybrid", "Remote/Distributed"],
      budget: ["Moderate", "Substantial"],
      userAccess: ["Good access", "Embedded with users"],
      riskTolerance: ["Risk-averse", "Moderate risk"],
      stakeholderInvolvement: ["Consultative", "Collaborative"]
    }
  },
  {
    id: "double-diamond",
    name: "Double Diamond",
    description: "A structured design process framework divided into four phases: discover, define, develop, and deliver, represented as two diamond shapes. The first diamond focuses on exploring and defining the right problem, while the second focuses on developing and delivering the right solution. It emphasizes both divergent thinking (exploring possibilities) and convergent thinking (focusing on solutions).",
    filters: {
      maturity: ["Intermediate", "Advanced"],
      timeline: ["3-6 months", "6+ months"],
      teamSize: ["Medium", "Large"],
      projectPhase: ["Discovery/Research", "Design/Ideation", "Development/Build", "Evaluation/Testing"],
      primaryGoal: ["Problem Solving", "Innovation"],
      organizationalStructure: ["Traditional/Waterfall", "Hybrid"],
      budget: ["Moderate", "Substantial"],
      userAccess: ["Good access"],
      riskTolerance: ["Risk-averse", "Moderate risk"],
      stakeholderInvolvement: ["Consultative", "Collaborative"]
    }
  },
  {
    id: "design-sprint",
    name: "Design Sprint",
    description: "A time-constrained, five-day process for rapidly prototyping and testing ideas with users. Developed by Google Ventures, it compresses months of work into a single week through structured daily activities. Teams move from problem identification to validated learning through sketching, deciding, prototyping, and testing.",
    filters: {
      maturity: ["Intermediate", "Advanced"],
      timeline: ["1-2 weeks"],
      teamSize: ["Small", "Medium"],
      projectPhase: ["Design/Ideation", "Evaluation/Testing"],
      primaryGoal: ["Innovation", "Problem Solving"],
      organizationalStructure: ["Startup/Agile", "Hybrid"],
      budget: ["Minimal", "Moderate"],
      userAccess: ["Limited access", "Good access"],
      riskTolerance: ["Moderate risk", "High risk"],
      stakeholderInvolvement: ["Minimal", "Consultative"]
    }
  },
  {
    id: "lean-ux",
    name: "Lean UX",
    description: "An approach that emphasizes rapid experimentation and learning over comprehensive documentation and upfront planning. It focuses on building minimum viable products (MVPs) to test assumptions quickly and iterate based on user feedback. Lean UX integrates closely with agile development practices and emphasizes outcomes over outputs.",
    filters: {
      maturity: ["Intermediate", "Advanced"],
      timeline: ["1-3 months"],
      teamSize: ["Small", "Medium"],
      projectPhase: ["Design/Ideation", "Development/Build", "Evaluation/Testing"],
      primaryGoal: ["Optimization", "Problem Solving"],
      organizationalStructure: ["Startup/Agile"],
      budget: ["Minimal", "Moderate"],
      userAccess: ["Limited access", "Good access"],
      riskTolerance: ["Moderate risk", "High risk"],
      stakeholderInvolvement: ["Minimal", "Consultative"]
    }
  },
  {
    id: "agile-ux",
    name: "Agile UX",
    description: "The integration of user experience design practices within agile software development methodologies. It adapts traditional UX methods to work within short development sprints and emphasizes collaboration between designers and developers. This approach balances user needs with technical constraints and delivery timelines.",
    filters: {
      maturity: ["Intermediate", "Advanced", "Expert"],
      timeline: ["1-3 months"],
      teamSize: ["Medium", "Large"],
      projectPhase: ["Development/Build", "Evaluation/Testing"],
      primaryGoal: ["Optimization", "Problem Solving"],
      organizationalStructure: ["Startup/Agile", "Hybrid"],
      budget: ["Moderate", "Substantial"],
      userAccess: ["Limited access", "Good access"],
      riskTolerance: ["Moderate risk", "High risk"],
      stakeholderInvolvement: ["Consultative", "Collaborative"]
    }
  },
  {
    id: "shape-up",
    name: "Shape Up",
    description: "Basecamp's product development methodology that works in six-week cycles with built-in 'circuit breakers' to prevent runaway projects. It emphasizes shaping work upfront, giving teams autonomy during execution, and including cool-down periods for reflection. The approach focuses on shipping meaningful improvements rather than following rigid feature roadmaps.",
    filters: {
      maturity: ["Advanced", "Expert"],
      timeline: ["6+ months"],
      teamSize: ["Small", "Medium"],
      projectPhase: ["Development/Build", "Evaluation/Testing"],
      primaryGoal: ["Optimization", "Innovation"],
      organizationalStructure: ["Startup/Agile"],
      budget: ["Moderate", "Substantial"],
      userAccess: ["Limited access", "Good access"],
      riskTolerance: ["High risk", "Innovation-focused"],
      stakeholderInvolvement: ["Minimal", "Consultative"]
    }
  },
  {
    id: "product-engineering-model",
    name: "Product Engineering Model",
    description: "A systematic approach to product development that integrates engineering principles with user-centered design throughout the product lifecycle. It emphasizes technical feasibility alongside user needs and business goals. This methodology focuses on creating scalable, maintainable solutions through structured development processes.",
    filters: {
      maturity: ["Intermediate", "Advanced"],
      timeline: ["3-6 months", "6+ months"],
      teamSize: ["Medium", "Large"],
      projectPhase: ["Discovery/Research", "Design/Ideation", "Development/Build", "Evaluation/Testing"],
      primaryGoal: ["Problem Solving", "Optimization"],
      organizationalStructure: ["Traditional/Waterfall", "Hybrid"],
      budget: ["Substantial"],
      userAccess: ["Good access"],
      riskTolerance: ["Risk-averse", "Moderate risk"],
      stakeholderInvolvement: ["Consultative", "Collaborative"]
    }
  },
  {
    id: "jobs-to-be-done",
    name: "Jobs-to-be-Done (JTBD)",
    description: "A framework that focuses on understanding what customers are trying to accomplish (their 'job') rather than just their demographics or preferences. It helps identify the underlying motivations and desired outcomes that drive customer behavior. JTBD guides innovation by revealing unmet needs and improvement opportunities in existing solutions.",
    filters: {
      maturity: ["Intermediate", "Advanced", "Expert"],
      timeline: ["1-3 months", "3-6 months"],
      teamSize: ["Small", "Medium"],
      projectPhase: ["Discovery/Research", "Design/Ideation"],
      primaryGoal: ["User Research", "Innovation"],
      organizationalStructure: ["Startup/Agile", "Traditional/Waterfall", "Hybrid", "Remote/Distributed"],
      budget: ["Moderate", "Substantial"],
      userAccess: ["Good access", "Embedded with users"],
      riskTolerance: ["Moderate risk", "High risk"],
      stakeholderInvolvement: ["Consultative", "Collaborative"]
    }
  },
  {
    id: "outcome-driven-innovation",
    name: "Outcome-Driven Innovation (ODI)",
    description: "A systematic approach to innovation that identifies all the jobs customers want to accomplish and the metrics they use to measure success. It uses quantitative research to discover which job steps are underserved by existing solutions. ODI provides a data-driven foundation for prioritizing innovation opportunities and developing breakthrough products.",
    filters: {
      maturity: ["Advanced", "Expert"],
      timeline: ["3-6 months", "6+ months"],
      teamSize: ["Medium", "Large"],
      projectPhase: ["Discovery/Research", "Design/Ideation"],
      primaryGoal: ["Innovation", "User Research"],
      organizationalStructure: ["Traditional/Waterfall", "Hybrid"],
      budget: ["Substantial", "Unlimited"],
      userAccess: ["Good access", "Embedded with users"],
      riskTolerance: ["Moderate risk", "Innovation-focused"],
      stakeholderInvolvement: ["Collaborative", "Co-creation"]
    }
  },
  {
    id: "design-systems-thinking",
    name: "Design Systems Thinking",
    description: "An approach to creating scalable, consistent design languages and component libraries across an organization's products. It focuses on building reusable patterns, guidelines, and tools that ensure coherent user experiences. Design systems thinking emphasizes governance, documentation, and cross-team collaboration to maintain consistency at scale.",
    filters: {
      maturity: ["Advanced", "Expert"],
      timeline: ["6+ months"],
      teamSize: ["Large", "Cross-functional"],
      projectPhase: ["Design/Ideation", "Development/Build"],
      primaryGoal: ["Optimization", "Problem Solving"],
      organizationalStructure: ["Startup/Agile", "Traditional/Waterfall", "Hybrid", "Remote/Distributed"],
      budget: ["Substantial", "Unlimited"],
      userAccess: ["Limited access", "Good access"],
      riskTolerance: ["Risk-averse", "Moderate risk"],
      stakeholderInvolvement: ["Collaborative", "Co-creation"]
    }
  },
  {
    id: "participatory-design",
    name: "Participatory Design",
    description: "A methodology that actively involves users as co-designers throughout the design process rather than just as research subjects. Participants contribute their expertise and perspectives to shape solutions that better meet their needs. This approach democratizes design decisions and often leads to more innovative and contextually appropriate solutions.",
    filters: {
      maturity: ["Intermediate", "Advanced"],
      timeline: ["3-6 months", "6+ months"],
      teamSize: ["Medium", "Large"],
      projectPhase: ["Discovery/Research", "Design/Ideation"],
      primaryGoal: ["User Research", "Innovation"],
      organizationalStructure: ["Startup/Agile", "Traditional/Waterfall", "Hybrid", "Remote/Distributed"],
      budget: ["Moderate", "Substantial"],
      userAccess: ["Embedded with users"],
      riskTolerance: ["Moderate risk", "High risk"],
      stakeholderInvolvement: ["Co-creation"]
    }
  },
  {
    id: "contextual-inquiry",
    name: "Contextual Inquiry",
    description: "A user research method that involves observing and interviewing users in their natural work environment while they perform real tasks. Researchers act as apprentices, learning from users about their workflows, challenges, and workarounds. This method provides rich insights into actual user behavior rather than reported behavior.",
    filters: {
      maturity: ["Intermediate", "Advanced", "Expert"],
      timeline: ["1-3 months"],
      teamSize: ["Small", "Medium"],
      projectPhase: ["Discovery/Research"],
      primaryGoal: ["User Research"],
      organizationalStructure: ["Startup/Agile", "Traditional/Waterfall", "Hybrid", "Remote/Distributed"],
      budget: ["Moderate", "Substantial"],
      userAccess: ["Embedded with users"],
      riskTolerance: ["Risk-averse", "Moderate risk"],
      stakeholderInvolvement: ["Minimal", "Consultative"]
    }
  },
  {
    id: "ethnographic-research",
    name: "Ethnographic Research",
    description: "An in-depth research approach borrowed from anthropology that involves immersing researchers in users' cultural and social contexts over extended periods. It seeks to understand the deeper cultural factors that influence user behavior and decision-making. Ethnographic research reveals insights that traditional research methods might miss by uncovering unspoken needs and cultural nuances.",
    filters: {
      maturity: ["Advanced", "Expert"],
      timeline: ["3-6 months", "6+ months"],
      teamSize: ["Small", "Medium"],
      projectPhase: ["Discovery/Research"],
      primaryGoal: ["User Research"],
      organizationalStructure: ["Startup/Agile", "Traditional/Waterfall", "Hybrid", "Remote/Distributed"],
      budget: ["Substantial", "Unlimited"],
      userAccess: ["Embedded with users"],
      riskTolerance: ["Moderate risk", "High risk"],
      stakeholderInvolvement: ["Minimal", "Consultative"]
    }
  },
  {
    id: "service-design",
    name: "Service Design",
    description: "A holistic approach to designing entire service ecosystems, including all touchpoints, interactions, and behind-the-scenes processes. It considers the end-to-end user journey across multiple channels and stakeholders. Service design emphasizes orchestrating all elements of a service to create seamless, valuable experiences for users.",
    filters: {
      maturity: ["Advanced", "Expert"],
      timeline: ["6+ months"],
      teamSize: ["Large", "Cross-functional"],
      projectPhase: ["Discovery/Research", "Design/Ideation", "Development/Build"],
      primaryGoal: ["Innovation", "Problem Solving"],
      organizationalStructure: ["Startup/Agile", "Traditional/Waterfall", "Hybrid", "Remote/Distributed"],
      budget: ["Substantial", "Unlimited"],
      userAccess: ["Good access", "Embedded with users"],
      riskTolerance: ["Moderate risk", "Innovation-focused"],
      stakeholderInvolvement: ["Collaborative", "Co-creation"]
    }
  },
  {
    id: "experience-mapping",
    name: "Experience Mapping",
    description: "A visualization technique that documents the user's journey through a product or service, including their actions, thoughts, and emotions at each touchpoint. It helps teams understand the complete user experience and identify pain points and opportunities for improvement. Experience maps create shared understanding across teams and guide strategic design decisions.",
    filters: {
      maturity: ["Beginner", "Intermediate", "Advanced"],
      timeline: ["1-3 months"],
      teamSize: ["Small", "Medium"],
      projectPhase: ["Discovery/Research", "Design/Ideation"],
      primaryGoal: ["User Research", "Problem Solving"],
      organizationalStructure: ["Startup/Agile", "Traditional/Waterfall", "Hybrid", "Remote/Distributed"],
      budget: ["Minimal", "Moderate"],
      userAccess: ["Limited access", "Good access"],
      riskTolerance: ["Risk-averse", "Moderate risk"],
      stakeholderInvolvement: ["Consultative", "Collaborative"]
    }
  },
  {
    id: "usability-testing",
    name: "Usability Testing",
    description: "A research method that involves observing real users as they attempt to complete tasks with a product or prototype. It identifies usability problems, measures task completion rates, and gathers qualitative feedback about the user experience. Usability testing provides direct evidence of how well a design works for its intended users.",
    filters: {
      maturity: ["Beginner", "Intermediate", "Advanced", "Expert"],
      timeline: ["1-2 weeks", "1-3 months"],
      teamSize: ["Small", "Medium"],
      projectPhase: ["Evaluation/Testing"],
      primaryGoal: ["Optimization", "User Research"],
      organizationalStructure: ["Startup/Agile", "Traditional/Waterfall", "Hybrid", "Remote/Distributed"],
      budget: ["Minimal", "Moderate"],
      userAccess: ["Limited access", "Good access"],
      riskTolerance: ["Risk-averse", "Moderate risk"],
      stakeholderInvolvement: ["Minimal", "Consultative"]
    }
  },
  {
    id: "ab-testing",
    name: "A/B Testing",
    description: "A quantitative research method that compares two or more versions of a design element to determine which performs better based on specific metrics. Users are randomly assigned to different versions, and their behavior is measured to identify the most effective option. A/B testing provides statistical evidence for design decisions and helps optimize user experiences.",
    filters: {
      maturity: ["Intermediate", "Advanced", "Expert"],
      timeline: ["1-3 months"],
      teamSize: ["Small", "Medium"],
      projectPhase: ["Evaluation/Testing", "Development/Build"],
      primaryGoal: ["Optimization"],
      organizationalStructure: ["Startup/Agile", "Hybrid"],
      budget: ["Moderate", "Substantial"],
      userAccess: ["No direct access", "Limited access"],
      riskTolerance: ["Risk-averse", "Moderate risk"],
      stakeholderInvolvement: ["Minimal", "Consultative"]
    }
  },
  {
    id: "heuristic-evaluation",
    name: "Heuristic Evaluation",
    description: "An expert review method where usability specialists evaluate a product against established usability principles (heuristics). It's a quick and cost-effective way to identify potential usability problems without involving users. Multiple evaluators typically conduct independent reviews to ensure comprehensive coverage of potential issues.",
    filters: {
      maturity: ["Beginner", "Intermediate", "Advanced"],
      timeline: ["1-2 weeks"],
      teamSize: ["Small"],
      projectPhase: ["Evaluation/Testing"],
      primaryGoal: ["Optimization", "Problem Solving"],
      organizationalStructure: ["Startup/Agile", "Traditional/Waterfall", "Hybrid", "Remote/Distributed"],
      budget: ["Minimal"],
      userAccess: ["No direct access"],
      riskTolerance: ["Risk-averse"],
      stakeholderInvolvement: ["Minimal", "Consultative"]
    }
  },
  {
    id: "cognitive-walkthroughs",
    name: "Cognitive Walkthroughs",
    description: "A usability evaluation method that involves experts stepping through a user interface to evaluate how easy it is for users to accomplish specific tasks. Evaluators consider the user's goals, knowledge, and likely actions at each step of the interaction. This method is particularly effective for identifying problems with task flows and information architecture.",
    filters: {
      maturity: ["Intermediate", "Advanced"],
      timeline: ["1-2 weeks"],
      teamSize: ["Small"],
      projectPhase: ["Evaluation/Testing"],
      primaryGoal: ["Optimization", "Problem Solving"],
      organizationalStructure: ["Startup/Agile", "Traditional/Waterfall", "Hybrid", "Remote/Distributed"],
      budget: ["Minimal", "Moderate"],
      userAccess: ["No direct access"],
      riskTolerance: ["Risk-averse", "Moderate risk"],
      stakeholderInvolvement: ["Minimal", "Consultative"]
    }
  }
];
