// thoda zada ts ho gya idhar

export enum SkillNames {
  HTML = "html",
  CSS = "css",
  JS = "js",
  TS = "ts",
  REACT = "react",
  NEXTJS = "nextjs",
  ANGULAR = "angular",
  TAILWIND = "tailwind",
  BOOTSTRAP = "bootstrap",
  REDUX = "redux",
  CONTEXT_API = "context_api",
  RECOIL = "recoil",
  REST_API = "rest_api",
  AXIOS = "axios",
  GIT = "git",
  GITHUB = "github",
  WORDPRESS = "wordpress",
  DOCKER = "docker",
  VITE = "vite",
  MYSQL = "mysql",
}


export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.HTML]: {
    id: 1,
    name: "html",
    label: "HTML5",
    shortDescription: "Building structured and semantic web pages.",
    color: "#e34c26",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },

  [SkillNames.CSS]: {
    id: 2,
    name: "css",
    label: "CSS3",
    shortDescription: "Creating responsive and beautiful interfaces.",
    color: "#1572b6",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },

  [SkillNames.JS]: {
    id: 3,
    name: "js",
    label: "JavaScript",
    shortDescription: "Making web applications interactive and dynamic.",
    color: "#f7df1e",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },

  [SkillNames.TS]: {
    id: 4,
    name: "ts",
    label: "TypeScript",
    shortDescription: "Writing scalable and type-safe JavaScript code.",
    color: "#3178c6",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },

  [SkillNames.REACT]: {
    id: 5,
    name: "react",
    label: "React.js",
    shortDescription: "Building reusable and dynamic UI components.",
    color: "#61dafb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },

  [SkillNames.NEXTJS]: {
    id: 6,
    name: "nextjs",
    label: "Next.js",
    shortDescription: "Developing fast and SEO-friendly web applications.",
    color: "#000000",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  },

  [SkillNames.ANGULAR]: {
    id: 7,
    name: "angular",
    label: "Angular",
    shortDescription: "Developing structured and scalable web applications.",
    color: "#dd0031",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angular/angular-original.svg",
  },

  [SkillNames.TAILWIND]: {
    id: 8,
    name: "tailwind",
    label: "Tailwind CSS",
    shortDescription: "Creating modern responsive UIs with utility-first CSS.",
    color: "#06b6d4",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  },

  [SkillNames.BOOTSTRAP]: {
    id: 9,
    name: "bootstrap",
    label: "Bootstrap",
    shortDescription: "Building responsive layouts with ready-to-use components.",
    color: "#7952b3",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
  },

  [SkillNames.REDUX]: {
    id: 10,
    name: "redux",
    label: "Redux",
    shortDescription: "Managing application state efficiently.",
    color: "#764abc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg",
  },

  [SkillNames.CONTEXT_API]: {
    id: 11,
    name: "context_api",
    label: "Context API",
    shortDescription: "Sharing application state across React components.",
    color: "#61dafb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },

  [SkillNames.RECOIL]: {
    id: 12,
    name: "recoil",
    label: "Recoil",
    shortDescription: "Managing shared state in React applications.",
    color: "#3578e5",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },

  [SkillNames.REST_API]: {
    id: 13,
    name: "rest_api",
    label: "REST APIs",
    shortDescription: "Integrating frontend applications with backend services.",
    color: "#009688",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },

  [SkillNames.AXIOS]: {
    id: 14,
    name: "axios",
    label: "Axios",
    shortDescription: "Handling API requests and seamless data integration.",
    color: "#671ddf",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/axios/axios-plain.svg",
  },

  [SkillNames.GIT]: {
    id: 15,
    name: "git",
    label: "Git",
    shortDescription: "Tracking code changes and managing development workflows.",
    color: "#f1502f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },

  [SkillNames.GITHUB]: {
    id: 16,
    name: "github",
    label: "GitHub",
    shortDescription: "Collaborating on projects and managing code repositories.",
    color: "#181717",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },

  [SkillNames.WORDPRESS]: {
    id: 17,
    name: "wordpress",
    label: "WordPress",
    shortDescription: "Building and managing dynamic websites.",
    color: "#21759b",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-original.svg",
  },

  [SkillNames.DOCKER]: {
    id: 18,
    name: "docker",
    label: "Docker",
    shortDescription: "Containerizing applications for consistent environments.",
    color: "#2496ed",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },

  [SkillNames.VITE]: {
    id: 19,
    name: "vite",
    label: "Vite",
    shortDescription: "Developing frontend applications with a fast build tool.",
    color: "#646cff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg",
  },

  [SkillNames.MYSQL]: {
    id: 20,
    name: "mysql",
    label: "MySQL",
    shortDescription: "Working with relational databases and SQL queries.",
    color: "#4479a1",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  },
};


export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
    "Only trained professionals can handle this much brightness. Proceed with sunglasses!",
    "Brace yourself! Light mode is about to make everything shine brighter than your future.",
    "Flipping the switch to light mode... Are you sure your eyes are ready for this?",
  ],
  dark: [
    "Light mode? I thought you went insane... but welcome back to the dark side!",
    "Switching to dark mode... How was life on the bright side?",
    "Dark mode activated! Thanks you from the bottom of my heart, and my eyes too.",
    "Welcome back to the shadows. How was life out there in the light?",
    "Dark mode on! Finally, someone who understands true sophistication.",
  ],
};
