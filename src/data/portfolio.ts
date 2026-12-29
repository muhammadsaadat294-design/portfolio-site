type Month = `${number}-${string}`;

interface Job {
  company: string;
  title: string;
  location?: string;
  start: Month;
  end?: Month;
  description: string;
}

export const experience: readonly Job[] = [
  {
    company: "Devnaza",
    title: "Junior Developer",
    location: "Multan, Pakistan",
    start: "2026-09",
    description: "I connect React.js interfaces to REST APIs and build backend features in C# and .NET.",
  },
  {
    company: "Jass Logics",
    title: "Web Development Intern",
    location: "Lahore, Pakistan",
    start: "2026-06",
    end: "2026-08",
    description: "I built frontend pages and wrote server-side logic in PHP and Laravel.",
  },
];

const current = experience[0];

export const profile = {
  firstName: "Muhammad",
  lastName: "Saadat",
  role: "Full-Stack Web Developer",
  focus: "React.js & .NET",
  intro: `I’m a ${current.title} at ${current.company}. I work on both sides of a web app, from the React interface to the C# code that powers it.`,
  location: "Multan, Pakistan",
} as const;

export const fullName = `${profile.firstName} ${profile.lastName}`;

export const education = {
  degree: "Bachelor of Science in Computer Science (BSCS)",
  university: "Bahauddin Zakariya University, Multan",
  start: 2024,
  graduation: 2028,
} as const;

export const skills = [
  { icon: "monitor", name: "Frontend", details: "React.js, JavaScript, HTML5, CSS3, Bootstrap" },
  { icon: "server", name: "Backend", details: "C#, .NET, PHP, Laravel, Node.js" },
  { icon: "network", name: "APIs & Authentication", details: "RESTful APIs, Laravel Sanctum, Axios, JSON" },
  { icon: "database", name: "Databases", details: "MySQL, SQL and database relationships" },
  { icon: "layers", name: "Laravel", details: "MVC, Eloquent ORM, migrations, routing, middleware, validation and authorization" },
  { icon: "braces", name: "Programming Concepts", details: "Object-oriented programming, CRUD operations and frontend integration" },
  { icon: "tools", name: "Development Tools", details: "Visual Studio, VS Code, Git, GitHub, Postman and Chrome DevTools" },
  { icon: "terminal", name: "PHP Development Environment", details: "Composer, XAMPP and Laragon" },
] as const;

export const email = "maliksaadi1328@gmail.com";
const github = "muhammadsaadat294-design";

export const contact = [
  { icon: "mail", label: "Email", text: email, href: `mailto:${email}` },
] as const;

export const socials = [
  { icon: "github", label: "GitHub", text: github, href: `https://github.com/${github}` },
  { icon: "linkedin", label: "LinkedIn", text: fullName, href: "https://www.linkedin.com/in/muhammad-saadat-b67385425" },
] as const;

export const cvFilename = "Muhammad-Saadat-Resume.pdf";
export const cvPath = `/${cvFilename}`;
