export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'server' | 'database' | 'layout' | 'wrench' | 'shield';
  accent: 'indigo' | 'violet' | 'sky' | 'emerald' | 'amber';
  featured?: boolean;
  skills: string[];
}

export interface CompanyProject {
  id: string;
  title: string;
  category: string;
  company: string;
  roleScope: string;
  description: string;
  modules?: string[];
  contributions: string[];
  focusAreas: string[];
  accent: 'indigo' | 'violet' | 'sky' | 'emerald';
}

export interface PersonalProject {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  isCurrent?: boolean;
  summary: string;
  responsibilities: string[];
  focusTags: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  shortDegree: string;
  specialization?: string;
  institution: string;
  location: string;
  period: string;
  score?: string;
  isCurrent?: boolean;
  highlights: string[];
}

/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO CONFIGURATION
 * Synced with Harshith Raj R's CV.
 * Place your resume PDF at: public/Harshith_Raj_R_Resume.pdf
 * ============================================================================
 */
export const PORTFOLIO_CONFIG = {
  personal: {
    name: 'Harshith Raj R',
    initials: 'HR',
    avatarUrl: '/harshith-pixel.jpg',
    designation: 'Software Engineer',
    heroTitle: 'Software Engineer | .NET Full-Stack Developer',
    company: 'ACN Healthcare RCM Services Pvt. Ltd.',
    experienceYears: '1+ Year',
    location: 'Bengaluru, India',
    careerFocus: [
      'Backend Engineering',
      '.NET Full-Stack Development',
      'SQL Server & T-SQL',
      'RESTful API Integration',
    ],
    heroIntro:
      "I'm a software engineer at ACN Healthcare. Most of my time goes into SQL Server and .NET: stored procedures, the APIs on top of them, and tuning slow queries. I've spent a little over a year on healthcare billing and internal business websites.",
    availabilityBadge: 'Software Engineer @ ACN Healthcare RCM Services Pvt. Ltd.',
  },
  links: {
    email: 'harshithraj36113@gmail.com',
    phone: '+91 9110855949',
    linkedin: 'https://www.linkedin.com/in/harshith-raj-r-2b397a383',
    github: 'https://github.com/HarshithRaj-25',
    // Original CV PDF stored at public/Harshith_Raj_R_Resume.pdf
    resumePdfPath: '/Harshith_Raj_R_Resume.pdf',
    resumeFileName: 'Harshith_Raj_R_Resume.pdf',
  },
  summary: {
    paragraphs: [
      "I've spent a little over a year in backend and database work, mostly on healthcare billing and internal business websites.",
      'My daily work is C#, ASP.NET and SQL Server: database objects, the REST APIs that call them, and wiring it all to the front end.',
      "I have working knowledge of ASP.NET Core, Entity Framework Core and ADO.NET, and I'm comfortable with HTML, CSS and JavaScript when a feature needs UI work.",
      'I turn business requirements into code that is easy to maintain: validated data, sensible permissions, and queries that run quickly after reading a lot of execution plans.',
    ],
    highlights: [
      {
        label: 'Current Role',
        value: 'Software Engineer',
        detail: 'ACN Healthcare RCM Services Pvt. Ltd.',
      },
      {
        label: 'Experience',
        value: '1+ Year',
        detail: 'Healthcare RCM & Web Systems',
      },
      {
        label: 'Core Stack',
        value: 'C# • .NET • T-SQL',
        detail: 'ASP.NET, Web API & SQL Server',
      },
      {
        label: 'Education',
        value: 'MCA & BCA',
        detail: 'Jain University & CMR University',
      },
    ],
  },
  skillCategories: [
    {
      id: 'backend',
      title: 'Languages & .NET Backend',
      subtitle: 'APIs, server logic and .NET libraries I work with',
      iconName: 'server',
      accent: 'indigo',
      featured: true,
      skills: [
        'C#',
        'T-SQL',
        'JavaScript',
        '.NET',
        '.NET Core',
        'ASP.NET',
        'ASP.NET Core',
        'ASP.NET Web API',
        'Entity Framework Core',
        'ADO.NET',
        'RESTful API Development',
        'API Integration',
        'JSON Serialization / Deserialization',
        'Dependency Injection',
        'Async/Await Programming',
        'Business Logic Implementation',
        'Database Connectivity',
      ],
    },
    {
      id: 'database',
      title: 'Databases & Performance Tuning',
      subtitle: 'Schema design, T-SQL objects and execution plan tuning',
      iconName: 'database',
      accent: 'violet',
      featured: true,
      skills: [
        'Microsoft SQL Server',
        'MySQL',
        'SQL',
        'Database Design',
        'Stored Procedures',
        'Functions',
        'Triggers',
        'Views',
        'CTEs',
        'Joins',
        'Subqueries',
        'Temporary Tables',
        'Indexes',
        'Transactions',
        'Query Optimization',
        'Execution Plan Analysis',
        'Performance Tuning',
        'Report Optimization',
        'Data Validation',
        'Troubleshooting',
      ],
    },
    {
      id: 'frontend',
      title: 'Frontend Development',
      subtitle: 'Browser interfaces, styling and client scripts',
      iconName: 'layout',
      accent: 'sky',
      skills: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'Bootstrap',
        'Responsive UI Development',
        'UI Animations',
      ],
    },
    {
      id: 'security',
      title: 'Security & Engineering Practices',
      subtitle: 'Access checks, code structure and debugging habits',
      iconName: 'shield',
      accent: 'amber',
      skills: [
        'Authentication',
        'Authorization',
        'JWT',
        'Role-Based Access Control (RBAC)',
        'Database Permissions',
        'Secure API Development',
        'Object-Oriented Programming (OOP)',
        'SOLID Principles',
        'Exception Handling',
        'Logging',
        'Debugging',
        'Clean Code',
        'Modular Design',
      ],
    },
    {
      id: 'tools',
      title: 'API Testing & Dev Tools',
      subtitle: 'Testing endpoints, source control and daily editors',
      iconName: 'wrench',
      accent: 'emerald',
      skills: [
        'Postman',
        'Swagger',
        'OpenAPI',
        'REST API Testing & Debugging',
        'Git',
        'GitHub',
        'Visual Studio',
        'Visual Studio Code',
        'SQL Server Management Studio (SSMS)',
        'Antigravity',
      ],
    },
  ] satisfies SkillCategory[],
  experience: [
    {
      id: 'acn-healthcare',
      role: 'Software Engineer',
      company: 'ACN Healthcare RCM Services Pvt. Ltd.',
      period: 'September 2025 – Present',
      location: 'Bengaluru, India',
      type: 'Full-Time • Healthcare RCM & Web Systems',
      isCurrent: true,
      summary:
        'I build and maintain the backend for healthcare billing (RCM) platforms and internal websites for onboarding and HR: database objects, APIs, and the occasional front-end screen.',
      responsibilities: [
        'Build and maintain backend components for healthcare Revenue Cycle Management (RCM) and internal web systems using C#, ASP.NET, .NET, SQL Server and T-SQL.',
        'Design and write database structures, stored procedures, functions, triggers and views around project requirements.',
        'Build and integrate RESTful APIs in ASP.NET and .NET with GET and POST endpoints connected to the database.',
        'Connect database operations, API logic and HTML, CSS and JavaScript screens into working features.',
        'Speed up slow SQL queries and long-running reports through query tuning, indexing and execution plan checks.',
        'Write T-SQL stored procedures that return JSON payloads directly for API consumption.',
        'Enforce data accuracy and access security using input validation, database permissions and role-based access control.',
        'Debug backend, API and database issues alongside application and functional teams.',
        'Contribute to healthcare payment processing, ERA auditing, employee onboarding, HR portals and internal workflow tools.',
      ],
      focusTags: [
        'C# & ASP.NET',
        '.NET Web API',
        'SQL Server & T-SQL',
        'JSON Stored Procedures',
        'Execution Plan Tuning',
        'RBAC & Data Security',
        'Healthcare RCM',
      ],
    },
    {
      id: 'eduphoenix-intern',
      role: 'Machine Learning Intern',
      company: 'Eduphoenix Solutions',
      period: 'June 2024 – August 2024',
      location: 'Bengaluru, India',
      type: 'Internship • Machine Learning & Data Analysis',
      isCurrent: false,
      summary:
        'I spent a summer internship building a machine learning model from raw market data through feature selection and evaluation.',
      responsibilities: [
        'Built a Stock Market Prediction model covering data preprocessing, feature engineering, exploratory data analysis, visualization and model evaluation.',
      ],
      focusTags: [
        'Data Preprocessing',
        'Feature Engineering',
        'Exploratory Data Analysis',
        'Model Evaluation',
      ],
    },
  ] satisfies ExperienceItem[],
  companyProjects: [
    {
      id: 'epic-id-hub',
      title: 'EPIC ID Hub – Employee Verification Application',
      category: 'Employee Verification & API Integration',
      company: 'ACN Healthcare RCM Services Pvt. Ltd.',
      roleScope: 'Backend, Database & Front End',
      description:
        'A client-requested verification tool that checks ACN employee records and issues EPIC IDs for allocated staff.',
      contributions: [
        'Built the validation workflow that verifies employee details before generating EPIC IDs.',
        'Integrated internal ACN REST APIs using GET and POST calls with backing database logic and front-end screens.',
        'Added input validation and workflow checks so the API and database stay in sync.',
      ],
      focusAreas: ['ASP.NET', 'C#', 'SQL Server', 'REST APIs'],
      accent: 'indigo',
    },
    {
      id: 'onboarding-assessment',
      title: 'Onboarding Assessment Application',
      category: 'Onboarding Platform',
      company: 'ACN Healthcare RCM Services Pvt. Ltd.',
      roleScope: 'Backend, Database & Front End',
      description:
        'An assessment platform that assigns project-specific tests to candidates during onboarding.',
      contributions: [
        'Built both the server logic and browser screens for candidate assessment flows.',
        'Designed the database tables and wrote stored procedures and API endpoints for assigning tests and tracking candidates.',
        'Implemented application rules to store results and keep onboarding tasks moving.',
      ],
      focusAreas: ['ASP.NET', 'SQL Server', 'REST APIs'],
      accent: 'sky',
    },
    {
      id: 'azalea-payments-era',
      title: 'Azalea Payments & ERA Auditing System',
      category: 'US Healthcare Billing & RCM',
      company: 'ACN Healthcare RCM Services Pvt. Ltd.',
      roleScope: 'Backend Database Engineering',
      description:
        'A US healthcare backend handling hospital billing, payment processing and Electronic Remittance Advice (ERA) audits.',
      contributions: [
        'Created tables, stored procedures, functions, triggers and views for payment checks, reconciliation and audit trails.',
        'Added JSON-based T-SQL processing and tuned heavy queries for transactional healthcare data.',
        'Maintained database components supporting hospital billing and ERA auditing.',
      ],
      focusAreas: ['SQL Server', 'T-SQL', 'JSON'],
      accent: 'violet',
    },
    {
      id: 'acn-employee-onboarding',
      title: 'ACN Employee Onboarding Portal',
      category: 'Internal Workflow Portal',
      company: 'ACN Healthcare RCM Services Pvt. Ltd.',
      roleScope: 'Backend Database & REST API Integration',
      description:
        'An internal portal that coordinates new-hire onboarding steps across teams.',
      contributions: [
        'Built backend database objects and REST API integrations for onboarding workflows.',
        'Wrote stored procedures, data checks and role-based access permissions across portal modules.',
      ],
      focusAreas: ['SQL Server', 'T-SQL', 'REST APIs', 'RBAC'],
      accent: 'emerald',
    },
    {
      id: 'hr-portals-exit-management',
      title: 'HR Portals & Employee Exit Management',
      category: 'Internal HR Operations',
      company: 'ACN Healthcare RCM Services Pvt. Ltd.',
      roleScope: 'Database Logic & Report Optimization',
      description:
        'Internal HR modules covering employee mapping and exit clearance workflows.',
      contributions: [
        'Wrote stored procedures and database logic for HR portal screens, employee mapping and exit workflows.',
        'Tuned long-running SQL reports so HR modules load data faster.',
      ],
      focusAreas: ['ASP.NET', 'SQL Server', 'T-SQL', 'Report Tuning'],
      accent: 'indigo',
    },
    {
      id: 'healthcare-ecommerce-platform',
      title: 'Healthcare Medical Products E-commerce Platform',
      category: 'Healthcare E-commerce',
      company: 'ACN Healthcare RCM Services Pvt. Ltd.',
      roleScope: 'Database & Backend Contributions',
      description:
        'A multi-portal medical supply e-commerce website serving admins, distributors and hospitals.',
      modules: ['Admin Portal', 'Distributor Portal', 'Hospital Portal'],
      contributions: [
        'Managed table structures and relationships across the three portal modules.',
        'Wrote SQL queries and stored procedures for catalog and order operations.',
        'Supported backend data tasks behind portal features.',
      ],
      focusAreas: ['SQL Server', 'Stored Procedures', 'Multi-Portal Data'],
      accent: 'emerald',
    },
  ] satisfies CompanyProject[],
  personalProjects: [
    {
      id: 'online-book-store',
      title: 'Online Book Store / Book Shelf',
      category: 'Personal Full-Stack Project',
      description:
        'A Node.js and MySQL bookstore website with user accounts, Open Library catalog lookup, cart and checkout flows, and an admin book manager.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MySQL'],
      features: [
        'User registration and login',
        'Secure password hashing',
        'Book browsing and categories',
        'Shopping cart',
        'Order management',
        'Checkout and address management',
        'Admin book management',
        'Open Library API integration',
      ],
    },
  ] satisfies PersonalProject[],
  education: [
    {
      id: 'mca-jain',
      degree: 'Master of Computer Applications (MCA)',
      shortDegree: 'MCA',
      specialization: 'Full Stack Development',
      institution: 'Jain University (Online)',
      location: 'Bengaluru, India',
      period: '2025 – Present',
      isCurrent: true,
      highlights: [
        'Specialization in Full Stack Development',
        'Web architecture and API design',
        'Database systems and server-side web platforms',
      ],
    },
    {
      id: 'bca-cmr',
      degree: 'Bachelor of Computer Applications (BCA) – General',
      shortDegree: 'BCA',
      institution: 'CMR University',
      location: 'Bengaluru, India',
      period: '2022 – 2025',
      score: 'CGPA: 7.49',
      isCurrent: false,
      highlights: [
        'Graduated with 7.49 CGPA',
        'Computer science, data structures and OOP',
        'Relational databases and web development',
      ],
    },
  ] satisfies EducationItem[],
};

export type ConsoleLineType =
  | 'keyword'
  | 'param'
  | 'accent'
  | 'success'
  | 'warn'
  | 'muted'
  | 'normal';

export interface ConsoleTab {
  id: string;
  label: string;
  language: string;
  badge: string;
  description: string;
  lines: Array<{ ln: string; code: string; type: ConsoleLineType }>;
}

export const HERO_CONSOLE_TABS: ConsoleTab[] = [
  {
    id: 'sql',
    label: 'StoredProcedure.sql',
    language: 'T-SQL • Stored Procedure + JSON',
    badge: 'SQL Server',
    description: 'T-SQL stored procedure accepting parameters and returning JSON-formatted data',
    lines: [
      { ln: '01', code: 'CREATE OR ALTER PROCEDURE dbo.usp_ValidateEmployeeEpic', type: 'keyword' },
      { ln: '02', code: '    @EmployeeCode VARCHAR(20),', type: 'param' },
      { ln: '03', code: '    @DepartmentId INT', type: 'param' },
      { ln: '04', code: 'AS BEGIN', type: 'keyword' },
      { ln: '05', code: '    SET NOCOUNT ON;', type: 'muted' },
      { ln: '06', code: '    SELECT e.EmployeeCode, e.FullName, e.EpicId,', type: 'normal' },
      { ln: '07', code: '           d.DepartmentName, e.VerificationStatus', type: 'normal' },
      { ln: '08', code: '    FROM dbo.EmployeeAllocations AS e', type: 'normal' },
      { ln: '09', code: '    INNER JOIN dbo.Departments AS d', type: 'normal' },
      { ln: '10', code: '        ON e.DepartmentId = d.DepartmentId', type: 'normal' },
      { ln: '11', code: '    WHERE e.EmployeeCode = @EmployeeCode', type: 'normal' },
      { ln: '12', code: '      AND e.DepartmentId = @DepartmentId', type: 'normal' },
      { ln: '13', code: '    FOR JSON PATH, WITHOUT_ARRAY_WRAPPER;', type: 'success' },
      { ln: '14', code: 'END;', type: 'keyword' },
    ],
  },
  {
    id: 'csharp',
    label: 'EmployeeApi.cs',
    language: 'C# • ASP.NET Web API + ADO.NET',
    badge: 'ADO.NET + SP',
    description: 'ASP.NET Web API executing SQL Server stored procedure via ADO.NET SqlCommand & SqlParameter',
    lines: [
      { ln: '01', code: '[HttpPost("api/v1/employees/validate")]', type: 'accent' },
      { ln: '02', code: 'public async Task<IActionResult> ValidateAsync(VerifyReq req)', type: 'keyword' },
      { ln: '03', code: '{', type: 'muted' },
      { ln: '04', code: '    using var conn = new SqlConnection(_connStr);', type: 'normal' },
      { ln: '05', code: '    using var cmd = new SqlCommand("dbo.usp_ValidateEmployeeEpic", conn);', type: 'normal' },
      { ln: '06', code: '    cmd.CommandType = CommandType.StoredProcedure;', type: 'accent' },
      { ln: '07', code: '    cmd.Parameters.Add("@EmployeeCode", SqlDbType.VarChar, 20).Value = req.Code;', type: 'param' },
      { ln: '08', code: '    cmd.Parameters.Add("@DepartmentId", SqlDbType.Int).Value = req.DeptId;', type: 'param' },
      { ln: '09', code: '    await conn.OpenAsync();', type: 'normal' },
      { ln: '10', code: '    var json = (await cmd.ExecuteScalarAsync())?.ToString();', type: 'success' },
      { ln: '11', code: '    return string.IsNullOrEmpty(json) ? NotFound() : Content(json, "application/json");', type: 'success' },
      { ln: '12', code: '}', type: 'muted' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend.html',
    language: 'HTML5 • CSS3 • JavaScript',
    badge: 'Frontend UI',
    description: 'Responsive HTML5/CSS3 card with JavaScript Fetch API consuming the .NET endpoint',
    lines: [
      { ln: '01', code: '<section class="verify-card" style="box-shadow: 0 10px 25px #3b271e22">', type: 'accent' },
      { ln: '02', code: '  <input id="empCode" type="text" placeholder="Employee Code" />', type: 'normal' },
      { ln: '03', code: '  <button id="verifyBtn" class="btn-espresso">Verify EPIC ID</button>', type: 'normal' },
      { ln: '04', code: '  <pre id="statusOutput" class="status-pill"></pre>', type: 'normal' },
      { ln: '05', code: '</section>', type: 'accent' },
      { ln: '06', code: '<script>', type: 'keyword' },
      { ln: '07', code: '  verifyBtn.onclick = async () => {', type: 'keyword' },
      { ln: '08', code: '    const res = await fetch("/api/v1/employees/validate", {', type: 'param' },
      { ln: '09', code: '      method: "POST", headers: { "Content-Type": "application/json" },', type: 'normal' },
      { ln: '10', code: '      body: JSON.stringify({ code: empCode.value, deptId: 104 })', type: 'normal' },
      { ln: '11', code: '    });', type: 'muted' },
      { ln: '12', code: '    statusOutput.textContent = JSON.stringify(await res.json(), null, 2);', type: 'success' },
      { ln: '13', code: '  };', type: 'muted' },
      { ln: '14', code: '</script>', type: 'keyword' },
    ],
  },
];
