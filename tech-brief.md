# Technical Brief: UX Methodology Filtering Tool

## Project Overview
Create an interactive web application that helps organizations select appropriate UX methodologies based on their specific context, constraints, and goals. Users will apply filters to narrow down a comprehensive list of 20 UX methodologies, with results updating dynamically as selections are made.

## Step-by-Step Development Instructions

### Phase 1: Project Setup and Structure

#### Step 1.1: Initialize Project
1. Create new project directory: `ux-methodology-filter`
2. Initialize package.json (if using Node.js/npm)
3. Set up basic file structure:
   ```
   /src
     /components
     /data
     /styles
     /utils
   /assets
   index.html
   ```

#### Step 1.2: Choose Technology Stack
**Recommended Stack:**
- HTML5, CSS3, JavaScript (ES6+)
- Optional: React.js or Vue.js for component management
- CSS Grid and Flexbox for layouts
- No backend required (client-side only)

### Phase 2: Data Implementation

#### Step 2.1: Create Methodology Database
Create file: `src/data/methodologies.js`

```javascript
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
```

#### Step 2.2: Create Filter Configuration
Create file: `src/data/filterConfig.js`

```javascript
export const filterConfig = {
  maturity: {
    label: "Organization Maturity Level",
    options: ["Beginner", "Intermediate", "Advanced", "Expert"],
    description: "Your organization's experience with UX practices"
  },
  timeline: {
    label: "Timeline Available",
    options: ["1-2 weeks", "1-3 months", "3-6 months", "6+ months"],
    description: "Time available for this project"
  },
  teamSize: {
    label: "Team Size & Resources",
    options: ["Small (1-3 people)", "Medium (4-10 people)", "Large (10+ people)", "Cross-functional"],
    description: "Size and composition of your team"
  },
  projectPhase: {
    label: "Project Phase",
    options: ["Discovery/Research", "Design/Ideation", "Development/Build", "Evaluation/Testing"],
    description: "Current phase of your project"
  },
  primaryGoal: {
    label: "Primary Goal",
    options: ["User Research", "Problem Solving", "Innovation", "Optimization"],
    description: "Main objective you want to achieve"
  },
  organizationalStructure: {
    label: "Organizational Structure",
    options: ["Startup/Agile", "Traditional/Waterfall", "Hybrid", "Remote/Distributed"],
    description: "How your organization operates"
  },
  budget: {
    label: "Budget/Resource Constraints",
    options: ["Minimal", "Moderate", "Substantial", "Unlimited"],
    description: "Available budget and resources"
  },
  userAccess: {
    label: "User Access/Availability",
    options: ["No direct access", "Limited access", "Good access", "Embedded with users"],
    description: "How easily you can reach your users"
  },
  riskTolerance: {
    label: "Risk Tolerance",
    options: ["Risk-averse", "Moderate risk", "High risk", "Innovation-focused"],
    description: "Comfort level with experimental approaches"
  },
  stakeholderInvolvement: {
    label: "Stakeholder Involvement Level",
    options: ["Minimal", "Consultative", "Collaborative", "Co-creation"],
    description: "How involved stakeholders want to be"
  }
};
```

### Phase 3: HTML Structure

#### Step 3.1: Create Base HTML
Create file: `index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UX Methodology Selector</title>
    <link rel="stylesheet" href="src/styles/main.css">
</head>
<body>
    <div class="app-container">
        <!-- Header -->
        <header class="app-header">
            <h1>UX Methodology Selector</h1>
            <p>Find the right UX methodology for your project by selecting filters that match your context and constraints.</p>
        </header>

        <!-- Main Content -->
        <main class="main-content">
            <!-- Filters Sidebar -->
            <aside class="filters-sidebar" id="filtersSidebar">
                <div class="filters-header">
                    <h2>Filters</h2>
                    <button class="clear-all-btn" id="clearAllBtn">Clear All</button>
                    <span class="active-filters-count" id="activeFiltersCount">0 filters active</span>
                </div>
                
                <div class="filters-container" id="filtersContainer">
                    <!-- Filters will be dynamically generated here -->
                </div>
            </aside>

            <!-- Results Area -->
            <section class="results-section">
                <div class="results-header">
                    <h2 id="resultsCount">20 methodologies match your criteria</h2>
                    <button class="mobile-filter-toggle" id="mobileFilterToggle">
                        <span>Filters</span>
                    </button>
                </div>
                
                <div class="methodology-grid" id="methodologyGrid">
                    <!-- Methodology cards will be dynamically generated here -->
                </div>

                <!-- Empty State -->
                <div class="empty-state" id="emptyState" style="display: none;">
                    <h3>No methodologies match your current filters</h3>
                    <p>Try removing some filters or selecting different options to see more results.</p>
                    <button class="clear-filters-btn" onclick="clearAllFilters()">Clear All Filters</button>
                </div>
            </section>
        </main>
    </div>

    <!-- Mobile Filter Overlay -->
    <div class="mobile-filter-overlay" id="mobileFilterOverlay">
        <div class="mobile-filter-content">
            <div class="mobile-filter-header">
                <h3>Filters</h3>
                <button class="close-mobile-filters" id="closeMobileFilters">&times;</button>
            </div>
            <div class="mobile-filters-container" id="mobileFiltersContainer">
                <!-- Mobile filters will be populated here -->
            </div>
        </div>
    </div>

    <script type="module" src="src/js/main.js"></script>
</body>
</html>
```

### Phase 4: CSS Styling

#### Step 4.1: Create Main Stylesheet
Create file: `src/styles/main.css`

```css
/* Reset and Base Styles */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
    line-height: 1.6;
    color: #333;
    background-color: #f8f9fa;
}

/* App Container */
.app-container {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}

/* Header */
.app-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 2rem;
    text-align: center;
}

.app-header h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
    font-weight: 700;
}

.app-header p {
    font-size: 1.1rem;
    opacity: 0.9;
    max-width: 600px;
    margin: 0 auto;
}

/* Main Content */
.main-content {
    display: grid;
    grid-template-columns: 320px 1fr;
    gap: 2rem;
    padding: 2rem;
    flex: 1;
    max-width: 1400px;
    margin: 0 auto;
    width: 100%;
}

/* Filters Sidebar */
.filters-sidebar {
    background: white;
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    height: fit-content;
    position: sticky;
    top: 2rem;
}

.filters-header {
    margin-bottom: 1.5rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid #e9ecef;
}

.filters-header h2 {
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
    color: #2c3e50;
}

.clear-all-btn {
    background: #dc3545;
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 6px;
    cursor: pointer;
    font-size: 0.9rem;
    transition: background-color 0.2s;
    margin-bottom: 0.5rem;
}

.clear-all-btn:hover {
    background: #c82333;
}

.clear-all-btn:disabled {
    background: #6c757d;
    cursor: not-allowed;
}

.active-filters-count {
    font-size: 0.9rem;
    color: #6c757d;
    display: block;
}

/* Filter Groups */
.filter-group {
    margin-bottom: 1.5rem;
}

.filter-group h3 {
    font-size: 1rem;
    margin-bottom: 0.75rem;
    color: #495057;
    font-weight: 600;
}

.filter-group p {
    font-size: 0.85rem;
    color: #6c757d;
    margin-bottom: 0.75rem;
}

.filter-options {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.filter-option {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.filter-option input[type="checkbox"] {
    width: 16px;
    height: 16px;
    accent-color: #667eea;
}

.filter-option label {
    font-size: 0.9rem;
    cursor: pointer;
    flex: 1;
}

/* Mobile Filter Toggle */
.mobile-filter-toggle {
    display: none;
    background: #667eea;
    color: white;
    border: none;
    padding: 0.75rem 1.5rem;
    border-radius: 6px;
    cursor: pointer;
    font-size: 1rem;
}

/* Results Section */
.results-section {
    background: white;
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.results-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid #e9ecef;
}

.results-header h2 {
    font-size: 1.5rem;
    color: #2c3e50;
}

/* Methodology Grid */
.methodology-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
    gap: 1.5rem;
}

/* Methodology Cards */
.methodology-card {
    background: #f8f9fa;
    border: 1px solid #e9ecef;
    border-radius: 8px;
    padding: 1.5rem;
    transition: transform 0.2s, box-shadow 0.2s;
    cursor: pointer;
}

.methodology-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
    border-color: #667eea;
}

.methodology-card h3 {
    font-size: 1.25rem;
    margin-bottom: 1rem;
    color: #2c3e50;
    font-weight: 600;
}

.methodology-card p {
    font-size: 0.95rem;
    line-height: 1.6;
    color: #495057;
    margin-bottom: 1rem;
}

.methodology-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 1rem;
}

.methodology-tag {
    background: #667eea;
    color: white;
    padding: 0.25rem 0.75rem;
    border-radius: 12px;
    font-size: 0.8rem;
    font-weight: 500;
}

/* Empty State */
.empty-state {
    text-align: center;
    padding: 3rem;
    color: #6c757d;
}

.empty-state h3 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: #495057;
}

.empty-state p {
    font-size: 1.1rem;
    margin-bottom: 1.5rem;
}

.clear-filters-btn {
    background: #667eea;
    color: white;
    border: none;
    padding: 0.75rem 1.5rem;
    border-radius: 6px;
    cursor: pointer;
    font-size: 1rem;
    transition: background-color 0.2s;
}

.clear-filters-btn:hover {
    background: #5a6fd8;
}

/* Mobile Filter Overlay */
.mobile-filter-overlay {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    z-index: 1000;
}

.mobile-filter-content {
    background: white;
    height: 100%;
    width: 100%;
    max-width: 400px;
    margin-left: auto;
    padding: 1rem;
    overflow-y: auto;
}

.mobile-filter-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid #e9ecef;
}

.close-mobile-filters {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: #6c757d;
}

/* Responsive Design */
@media (max-width: 768px) {
    .main-content {
        grid-template-columns: 1fr;
        padding: 1rem;
        gap: 1rem;
    }
    
    .filters-sidebar {
        display: none;
    }
    
    .mobile-filter-toggle {
        display: block;
    }
    
    .methodology-grid {
        grid-template-columns: 1fr;
    }
    
    .app-header {
        padding: 1.5rem 1rem;
    }
    
    .app-header h1 {
        font-size: 2rem;
    }
    
    .results-header {
        flex-direction: column;
        gap: 1rem;
        align-items: stretch;
    }
}

@media (max-width: 480px) {
    .methodology-grid {
        gap: 1rem;
    }
    
    .methodology-card {
        padding: 1rem;
    }
    
    .app-header h1 {
        font-size: 1.75rem;
    }
}

/* Loading States */
.loading {
    opacity: 0.6;
    pointer-events: none;
}

/* Accessibility */
@media (prefers-reduced-motion: reduce) {
    .methodology-card {
        transition: none;
    }
    
    .methodology-card:hover {
        transform: none;
    }
}

/* Focus States */
.filter-option input[type="checkbox"]:focus {
    outline: 2px solid #667eea;
    outline-offset: 2px;
}

button:focus {
    outline: 2px solid #667eea;
    outline-offset: 2px;
}
```

### Phase 5: JavaScript Implementation

#### Step 5.1: Create Main JavaScript File
Create file: `src/js/main.js`

```javascript
import { methodologies } from '../data/methodologies.js';
import { filterConfig } from '../data/filterConfig.js';

class UXMethodologyFilter {
    constructor() {
        this.methodologies = methodologies;
        this.filterConfig = filterConfig;
        this.activeFilters = {};
        this.filteredMethodologies = [...methodologies];
        
        this.init();
    }

    init() {
        this.renderFilters();
        this.renderMethodologies();
        this.bindEvents();
        this.updateResultsCount();
    }

    bindEvents() {
        // Clear all filters button
        document.getElementById('clearAllBtn').addEventListener('click', () => {
            this.clearAllFilters();
        });

        // Mobile filter toggle
        document.getElementById('mobileFilterToggle').addEventListener('click', () => {
            this.toggleMobileFilters();
        });

        // Close mobile filters
        document.getElementById('closeMobileFilters').addEventListener('click', () => {
            this.closeMobileFilters();
        });

        // Close mobile filters on overlay click
        document.getElementById('mobileFilterOverlay').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) {
                this.closeMobileFilters();
            }
        });
    }

    renderFilters() {
        const filtersContainer = document.getElementById('filtersContainer');
        const mobileFiltersContainer = document.getElementById('mobileFiltersContainer');
        
        let filtersHTML = '';

        Object.entries(this.filterConfig).forEach(([key, config]) => {
            const filterGroupHTML = `
                <div class="filter-group">
                    <h3>${config.label}</h3>
                    <p>${config.description}</p>
                    <div class="filter-options">
                        ${config.options.map(option => `
                            <div class="filter-option">
                                <input 
                                    type="checkbox" 
                                    id="${key}-${this.sanitizeId(option)}" 
                                    value="${option}"
                                    data-filter-key="${key}"
                                    onchange="methodologyFilter.handleFilterChange(event)"
                                >
                                <label for="${key}-${this.sanitizeId(option)}">${option}</label>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
            filtersHTML += filterGroupHTML;
        });

        filtersContainer.innerHTML = filtersHTML;
        mobileFiltersContainer.innerHTML = filtersHTML;
    }

    sanitizeId(str) {
        return str.toLowerCase().replace(/[^a-z0-9]/g, '-');
    }

    handleFilterChange(event) {
        const filterKey = event.target.dataset.filterKey;
        const filterValue = event.target.value;
        const isChecked = event.target.checked;

        if (!this.activeFilters[filterKey]) {
            this.activeFilters[filterKey] = [];
        }

        if (isChecked) {
            this.activeFilters[filterKey].push(filterValue);
        } else {
            this.activeFilters[filterKey] = this.activeFilters[filterKey].filter(
                value => value !== filterValue
            );
            if (this.activeFilters[filterKey].length === 0) {
                delete this.activeFilters[filterKey];
            }
        }

        // Sync checkboxes between desktop and mobile
        this.syncCheckboxes(filterKey, filterValue, isChecked);

        this.applyFilters();
        this.updateActiveFiltersCount();
    }

    syncCheckboxes(filterKey, filterValue, isChecked) {
        const desktopCheckbox = document.querySelector(`#filtersContainer input[data-filter-key="${filterKey}"][value="${filterValue}"]`);
        const mobileCheckbox = document.querySelector(`#mobileFiltersContainer input[data-filter-key="${filterKey}"][value="${filterValue}"]`);
        
        if (desktopCheckbox) desktopCheckbox.checked = isChecked;
        if (mobileCheckbox) mobileCheckbox.checked = isChecked;
    }

    applyFilters() {
        if (Object.keys(this.activeFilters).length === 0) {
            this.filteredMethodologies = [...this.methodologies];
        } else {
            this.filteredMethodologies = this.methodologies.filter(methodology => {
                return Object.entries(this.activeFilters).every(([filterKey, filterValues]) => {
                    return filterValues.some(filterValue => 
                        methodology.filters[filterKey] && 
                        methodology.filters[filterKey].includes(filterValue)
                    );
                });
            });
        }

        this.renderMethodologies();
        this.updateResultsCount();
    }

    renderMethodologies() {
        const methodologyGrid = document.getElementById('methodologyGrid');
        const emptyState = document.getElementById('emptyState');

        if (this.filteredMethodologies.length === 0) {
            methodologyGrid.style.display = 'none';
            emptyState.style.display = 'block';
            return;
        }

        methodologyGrid.style.display = 'grid';
        emptyState.style.display = 'none';

        const methodologiesHTML = this.filteredMethodologies.map(methodology => `
            <div class="methodology-card" data-methodology-id="${methodology.id}">
                <h3>${methodology.name}</h3>
                <p>${methodology.description}</p>
                <div class="methodology-tags">
                    ${this.getMethodologyTags(methodology).map(tag => 
                        `<span class="methodology-tag">${tag}</span>`
                    ).join('')}
                </div>
            </div>
        `).join('');

        methodologyGrid.innerHTML = methodologiesHTML;
    }

    getMethodologyTags(methodology) {
        const tags = [];
        
        // Add timeline tag
        if (methodology.filters.timeline && methodology.filters.timeline.length > 0) {
            tags.push(methodology.filters.timeline[0]);
        }
        
        // Add team size tag
        if (methodology.filters.teamSize && methodology.filters.teamSize.length > 0) {
            tags.push(methodology.filters.teamSize[0]);
        }
        
        // Add primary goal tag
        if (methodology.filters.primaryGoal && methodology.filters.primaryGoal.length > 0) {
            tags.push(methodology.filters.primaryGoal[0]);
        }

        return tags.slice(0, 3); // Limit to 3 tags
    }

    updateResultsCount() {
        const resultsCount = document.getElementById('resultsCount');
        const count = this.filteredMethodologies.length;
        const methodologyText = count === 1 ? 'methodology' : 'methodologies';
        resultsCount.textContent = `${count} ${methodologyText} match your criteria`;
    }

    updateActiveFiltersCount() {
        const activeFiltersCount = document.getElementById('activeFiltersCount');
        const clearAllBtn = document.getElementById('clearAllBtn');
        
        const totalActiveFilters = Object.values(this.activeFilters).reduce(
            (total, filters) => total + filters.length, 0
        );

        const filterText = totalActiveFilters === 1 ? 'filter' : 'filters';
        activeFiltersCount.textContent = `${totalActiveFilters} ${filterText} active`;
        
        clearAllBtn.disabled = totalActiveFilters === 0;
    }

    clearAllFilters() {
        this.activeFilters = {};
        
        // Uncheck all checkboxes
        document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
            checkbox.checked = false;
        });

        this.applyFilters();
        this.updateActiveFiltersCount();
    }

    toggleMobileFilters() {
        const overlay = document.getElementById('mobileFilterOverlay');
        overlay.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    closeMobileFilters() {
        const overlay = document.getElementById('mobileFilterOverlay');
        overlay.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Initialize the application
const methodologyFilter = new UXMethodologyFilter();

// Make it globally accessible for event handlers
window.methodologyFilter = methodologyFilter;

// Global function for clearing filters (used in empty state)
window.clearAllFilters = () => {
    methodologyFilter.clearAllFilters();
};
```

### Phase 6: Testing and Quality Assurance

#### Step 6.1: Testing Checklist
Create file: `testing-checklist.md`

```markdown
# UX Methodology Filter - Testing Checklist

## Functionality Testing
- [ ] All 20 methodologies display correctly on initial load
- [ ] Filter selections update results in real-time
- [ ] Multiple filters within same category work (OR logic)
- [ ] Multiple filters across categories work (AND logic)
- [ ] Clear All button removes all filters and shows all methodologies
- [ ] Active filter count updates correctly
- [ ] Empty state displays when no methodologies match filters
- [ ] Methodology cards display name, description, and relevant tags

## Mobile Testing
- [ ] Mobile filter toggle button appears on small screens
- [ ] Mobile filter overlay opens and closes correctly
- [ ] Filter selections sync between desktop and mobile views
- [ ] Touch interactions work properly
- [ ] Scrolling works in mobile filter overlay

## Responsive Design Testing
- [ ] Layout adapts correctly at 768px breakpoint
- [ ] Layout adapts correctly at 480px breakpoint
- [ ] Text remains readable at all screen sizes
- [ ] Cards stack properly on mobile
- [ ] Filter sidebar becomes hidden on mobile

## Accessibility Testing
- [ ] All interactive elements are keyboard accessible
- [ ] Focus indicators are visible
- [ ] Screen reader can navigate all content
- [ ] Color contrast meets WCAG AA standards
- [ ] All form elements have proper labels

## Performance Testing
- [ ] Filtering response time is under 100ms
- [ ] No memory leaks with repeated filter changes
- [ ] Smooth animations and transitions
- [ ] Fast initial page load

## Browser Compatibility
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari
- [ ] Mobile Chrome
```

#### Step 6.2: User Testing Script
Create file: `user-testing-script.md`

```markdown
# User Testing Script

## Pre-test Setup
- Have test users use their own devices
- Don't provide guidance unless they're completely stuck
- Ask them to think aloud during the process

## Test Scenarios

### Scenario 1: New UX Team
"You're part of a small, new UX team (3 people) at a startup. You have 2 months to research and understand your users better. You have a moderate budget and good access to users. Find methodologies that would work for your situation."

**Expected filters:**
- Team Size: Small
- Timeline: 1-3 months
- Primary Goal: User Research
- Budget: Moderate
- User Access: Good access

### Scenario 2: Enterprise Optimization
"You work at a large, traditional company and need to optimize an existing product. You have a big team, substantial budget, but limited user access. The project needs to be completed in 6+ months. Find appropriate methodologies."

**Expected filters:**
- Team Size: Large
- Timeline: 6+ months
- Primary Goal: Optimization
- Budget: Substantial
- User Access: Limited access
- Organizational Structure: Traditional/Waterfall

### Scenario 3: Quick Problem Solving
"You need to solve a specific UX problem quickly. You have 1-2 weeks, a small team, and minimal budget. Find methodologies that could work."

**Expected filters:**
- Timeline: 1-2 weeks
- Team Size: Small
- Budget: Minimal
- Primary Goal: Problem Solving

## Questions to Ask
1. How intuitive was the filtering process?
2. Did the results match your expectations?
3. Was any information missing that you needed?
4. How was the mobile experience?
5. Would you use this tool in your work?
```

### Phase 7: Deployment and Documentation

#### Step 7.1: Deployment Instructions
Create file: `deployment-guide.md`

```markdown
# Deployment Guide

## Static Hosting (Recommended)
This application is client-side only and can be deployed to any static hosting service.

### Netlify Deployment
1. Connect your GitHub repository to Netlify
2. Set build command: (leave empty)
3. Set publish directory: `/` (root)
4. Deploy

### Vercel Deployment
1. Import project from GitHub
2. No build configuration needed
3. Deploy

### GitHub Pages
1. Enable GitHub Pages in repository settings
2. Select source branch (main/master)
3. Site will be available at `https://username.github.io/repository-name`

## Local Development
1. Clone repository
2. Open `index.html` in browser, or
3. Use local server: `python -m http.server 8000` or `npx serve`

## File Structure
```
/
├── index.html
├── src/
│   ├── data/
│   │   ├── methodologies.js
│   │   └── filterConfig.js
│   ├── js/
│   │   └── main.js
│   └── styles/
│       └── main.css
├── testing-checklist.md
├── user-testing-script.md
└── deployment-guide.md
```
```

#### Step 7.2: README File
Create file: `README.md`

```markdown
# UX Methodology Selector

An interactive web application that helps organizations select appropriate UX methodologies based on their specific context, constraints, and goals.

## Features

- **20 UX Methodologies**: Comprehensive database of methodologies from Design Thinking to A/B Testing
- **10 Filter Categories**: Filter by maturity, timeline, team size, budget, and more
- **Real-time Filtering**: Results update instantly as filters are applied
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Accessibility**: WCAG 2.1 AA compliant

## Usage

1. Visit the application
2. Select filters that match your project context
3. Browse the filtered methodology cards
4. Click "Clear All" to reset filters

## Filter Categories

- Organization Maturity Level
- Timeline Available  
- Team Size & Resources
- Project Phase
- Primary Goal
- Organizational Structure
- Budget/Resource Constraints
- User Access/Availability
- Risk Tolerance
- Stakeholder Involvement Level

## Development

This is a client-side application built with vanilla JavaScript, HTML, and CSS.

### Local Development
```bash
# Clone the repository
git clone [repository-url]

# Open index.html in browser or use local server
python -m http.server 8000
# or
npx serve
```

### File Structure
- `index.html` - Main application file
- `src/data/` - Methodology and filter configuration data
- `src/js/` - Application logic
- `src/styles/` - CSS styling

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details
```

## Success Metrics and Validation

### Key Performance Indicators
- **Usability**: Users can find relevant methodologies within 2-3 filter selections
- **Performance**: Filtering response time under 100ms
- **Accessibility**: WCAG 2.1 AA compliance
- **Mobile Experience**: Functional on devices 320px width and above
- **User Satisfaction**: 80%+ of test users find the tool helpful

### Validation Methods
1. **User Testing**: Conduct testing with 5-10 UX professionals
2. **Analytics**: Track filter usage patterns and popular methodologies
3. **Performance Monitoring**: Measure load times and interaction responsiveness
4. **Accessibility Audit**: Use automated tools and manual testing

This comprehensive technical brief provides everything needed to build the UX Methodology Filtering Tool, from initial setup through deployment and validation.