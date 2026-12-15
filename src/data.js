export const profile = {
  email: "jahanvisoni72@gmail.com",
  github: "https://github.com/Soniijahanvii",
  linkedin: "https://www.linkedin.com/in/jahanvi-soni-4135a9216/",
  name: "Jahanvi Soni",
  phone: "9522252147",
  role: "Frontend Developer",
  photo: "photos/jahanvi-profile.jpeg",
  resume: "assets/Jahanvi_Soni-Resume.pdf",
  skills: [
    "HTML5",
    "CSS3",
    "JavaScript",
    "TypeScript",
    "React.js",
    "Next.js",
    "Angular",
    "Tailwind CSS",
    "Bootstrap",
    "Redux",
    "Context API",
    "Recoil",
    "REST APIs",
    "Axios",
    "Git",
    "GitHub",
    "WordPress",
    "Docker",
    "Vite",
    "MySQL",
  ],
  intro:
    "I’m Jahanvi Soni, a frontend developer. I build responsive websites with React.js, JavaScript, Tailwind CSS and WordPress.",
  bio: "I work on the parts of a site people interact with every day, from checking in for a shift to booking a hotel. I also connect those interfaces to APIs, databases and spreadsheets.",
};
export const projects = [
  {
    name: "Sirican HRMS Dashboard",
    category: "Attendance dashboard",
    tech: ["React.js", "Tailwind CSS", "PHP", "MySQL"],
    description:
      "I built an HR dashboard for punch-ins, attendance and leave requests. PHP APIs connect the React interface to employee records in MySQL.",
    url: "https://clockin.sirican.digital/",
    image: "assets/projects-screenshots/Sirican-dashboard/dashboard.png",
    video: "assets/projects-screenshots/Sirican-dashboard/Dashboard.mp4",
  },
  {
    name: "RIE 2027",
    category: "Event management",
    tech: ["React.js", "Tailwind CSS", "Node.js", "MySQL", "REST APIs"],
    description:
      "I connected registration, hotel bookings and activity selection for RIE 2027. A scheduled sync keeps the event database aligned with the team’s spreadsheet.",
    url: "https://www.rie2027.co.in/",
    image: "assets/projects-screenshots/RIE/RIE.png",
    video: "assets/projects-screenshots/RIE/RIE.mp4",
  },
  {
    name: "Wedding Website",
    category: "Wedding invitation",
    tech: ["React.js", "Tailwind CSS", "Google Sheets"],
    description:
      "I built a responsive wedding website and connected the guest form to Google Sheets so the couple could manage replies in one place.",
    url: "https://virajanastasiiawedding.com/",
    image: "assets/projects-screenshots/wedding-web/wedding-web.png",
    video: "assets/projects-screenshots/Wedding-web/wedding-web.mp4",
  },
  {
    name: "HRH Hotels Website",
    category: "Hotel booking",
    tech: ["React.js", "Tailwind CSS", "APIs"],
    description:
      "I integrated the hotel booking APIs so guests see relevant hotel information as soon as they select check-in and check-out dates.",
    url: "https://hrhhotels.sirican.digital/",
    image: "assets/projects-screenshots/HRH/hrh.png",
    video: "assets/projects-screenshots/HRH/HRH.mp4",
  },
  {
    name: "Dfurn",
    category: "Furniture catalogue",
    tech: ["Angular", "HTML5", "CSS3", "APIs"],
    description:
      "I developed the responsive Angular frontend for Dfurn and connected its furniture catalogue to live product data through APIs.",
    url: "https://dfurn.in",
    image: "assets/projects-screenshots/dfurn/dfurn.png",
    video: "assets/projects-screenshots/dfurn/dfurn.mp4",
  },
  {
    name: "Banyanroots",
    category: "Online grocery store",
    tech: ["WordPress", "WooCommerce", "APIs"],
    description:
      "I built a grocery storefront where customers can browse products, check prices and add items to their cart. APIs keep the product details up to date.",
    url: "https://banyanroots.in",
    image: "assets/projects-screenshots/banyanroots/banyanroots.png",
    video: "assets/projects-screenshots/banyanroots/banyanroots.mp4",
  },
  {
    name: "Hey Concrete",
    category: "Wall panel collections",
    tech: ["WordPress", "HTML5", "CSS3"],
    description:
      "I customised the site around wall panel collections so visitors can explore categories, textures and finishes on desktop and mobile.",
    url: "https://heyconcrete.com/",
    image: "assets/projects-screenshots/heyconcrete/heyconcrete.png",
    video: "assets/projects-screenshots/heyconcrete/heyconcrete.mp4",
  },
  {
    name: "Vedanta Law Chambers",
    category: "Law firm website",
    tech: ["WordPress", "HTML5", "CSS3"],
    description:
      "I organised legal services, attorney profiles and contact details into a responsive site so visitors can find the right practice area and reach the firm.",
    url: "https://vedantalawchambers.com/",
    image: "assets/projects-screenshots/vedanta/vedanta.png",
    video: "assets/projects-screenshots/vedanta/vedanta.mp4",
  },
];
export function asset(path) {
  const file = __MEDIA__.find((f) => f.toLowerCase() === path?.toLowerCase());
  return file ? import.meta.env.BASE_URL + file : null;
}
