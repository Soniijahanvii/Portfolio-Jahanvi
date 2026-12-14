import AceTernityLogo from "@/components/logos/aceternity";
// import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { MonitorSmartphone } from "lucide-react";
import {
  ArrowDownUpIcon,
  ArrowUpRight,
  ExternalLink,
  Link2,
  MoveUpRight,

} from "lucide-react";
// import Image from "next/image";
import Link from "next/link";
import { ReactNode, } from "react";
import { RiNextjsFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiChakraui,
  SiDocker,
  SiExpress,
  SiFirebase,
  SiJavascript,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReactquery,
  SiSanity,
  SiShadcnui,
  SiSocketdotio,
  SiSupabase,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVuedotjs,
  SiVite,
  SiNetlify,
  SiHtml5,
  SiCss3,
  SiBootstrap,
  SiApachemaven,
  SiCplusplus,
  SiArduino,
  SiGoogleplay,
  SiApple,
  SiReact,
  SiRedux,
  SiRazorpay,
  SiGooglemaps,
  SiStripe,
  SiCoinbase,
  SiGoogleadsense,
  SiPaypal,
  SiFigma,
  SiCanva, SiFramer, SiInvision, SiSketch, SiAdobexd, SiAngular, SiPostman, SiWordpress, SiWoo ,SiPhp ,SiMysql

} from "react-icons/si";
import { TbBrandFramerMotion } from "react-icons/tb";
import css from "styled-jsx/css";
const BASE_PATH = "/assets/projects-screenshots";

const ProjectsLinks = ({
  live,
  repo,
  playStore,
  appStore,
  apkDownload,
}: {
  live?: string;
  repo?: string;
  playStore?: string;
  appStore?: string;
  apkDownload?: string;
}) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8 flex-wrap">
      {playStore && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={playStore}
        >
          <Button variant={"default"} size={"sm"}>
            Play Store
            <SiGoogleplay className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {appStore && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={appStore}
        >
          <Button variant={"default"} size={"sm"}>
            App Store
            <SiApple className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {apkDownload && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={apkDownload}
        >
          <Button variant={"default"} size={"sm"}>
            Download APK
            <ArrowDownUpIcon className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
const PROJECT_SKILLS = {

  next: {
    title: "Next.js",
    bg: "black",
    fg: "white",
    icon: <RiNextjsFill />,
  },
  chakra: {
    title: "Chakra UI",
    bg: "black",
    fg: "white",
    icon: <SiChakraui />,
  },
  node: {
    title: "Node.js",
    bg: "black",
    fg: "white",
    icon: <RiNodejsFill />,
  },
  python: {
    title: "Python",
    bg: "black",
    fg: "white",
    icon: <SiPython />,
  },
  prisma: {
    title: "prisma",
    bg: "black",
    fg: "white",
    icon: <SiPrisma />,
  },
  postgres: {
    title: "PostgreSQL",
    bg: "black",
    fg: "white",
    icon: <SiPostgresql />,
  },
  mongo: {
    title: "MongoDB",
    bg: "black",
    fg: "white",
    icon: <SiMongodb />,
  },
  express: {
    title: "Express",
    bg: "black",
    fg: "white",
    icon: <SiExpress />,
  },
  reactQuery: {
    title: "React Query",
    bg: "black",
    fg: "white",
    icon: <SiReactquery />,
  },
  shadcn: {
    title: "ShanCN UI",
    bg: "black",
    fg: "white",
    icon: <SiShadcnui />,
  },
  aceternity: {
    title: "Aceternity",
    bg: "black",
    fg: "white",
    icon: <AceTernityLogo />,
  },
  tailwind: {
    title: "Tailwind",
    bg: "black",
    fg: "white",
    icon: <SiTailwindcss />,
  },
  docker: {
    title: "Docker",
    bg: "black",
    fg: "white",
    icon: <SiDocker />,
  },
  yjs: {
    title: "Y.js",
    bg: "black",
    fg: "white",
    icon: (
      <span>
        <strong>Y</strong>js
      </span>
    ),
  },
  firebase: {
    title: "Firebase",
    bg: "black",
    fg: "white",
    icon: <SiFirebase />,
  },
  sockerio: {
    title: "Socket.io",
    bg: "black",
    fg: "white",
    icon: <SiSocketdotio />,
  },
  js: {
    title: "JavaScript",
    bg: "black",
    fg: "white",
    icon: <SiJavascript />,
  },
  ts: {
    title: "TypeScript",
    bg: "black",
    fg: "white",
    icon: <SiTypescript />,
  },
  vue: {
    title: "Vue.js",
    bg: "black",
    fg: "white",
    icon: <SiVuedotjs />,
  },
  react: {
    title: "React.js",
    bg: "black",
    fg: "white",
    icon: <RiReactjsFill />,
  },
  sanity: {
    title: "Sanity",
    bg: "black",
    fg: "white",
    icon: <SiSanity />,
  },
  spline: {
    title: "Spline",
    bg: "black",
    fg: "white",
    icon: <SiThreedotjs />,
  },
  gsap: {
    title: "GSAP",
    bg: "black",
    fg: "white",
    icon: "",
  },
  framerMotion: {
    title: "Framer Motion",
    bg: "black",
    fg: "white",
    icon: <TbBrandFramerMotion />,
  },
  supabase: {
    title: "Supabase",
    bg: "black",
    fg: "white",
    icon: <SiSupabase />,
  },
  // +
  vite: {
    title: "Vite",
    bg: "black",
    fg: "white",
    icon: <SiVite />,
  },
  openai: {
    title: "OpenAI",
    bg: "black",
    fg: "white",
    icon: <img src="assets/icons/openai-svgrepo-com_white.svg" alt="OpenAI" />,
  },
  netlify: {
    title: "Netlify",
    bg: "black",
    fg: "white",
    icon: <SiNetlify />,
  },
  html: {
    title: "HTML5",
    bg: "black",
    fg: "white",
    icon: <SiHtml5 />,
  },
  css: {
    title: "CSS3",
    bg: "black",
    fg: "white",
    icon: <SiCss3 />,
  },
  bootstrap: {
    title: "Bootstrap",
    bg: "black",
    fg: "white",
    icon: <SiBootstrap />,
  },
  maven: {
    title: "Maven",
    bg: "black",
    fg: "white",
    icon: <SiApachemaven />,
  },
  java: {
    title: "Java",
    bg: "black",
    fg: "white",
    icon: <img src="assets/icons/icons8-java.svg" alt="Java" />,
  },
  cplusplus: {
    title: "C++",
    bg: "black",
    fg: "white",
    icon: <SiCplusplus />,
  },
  arduino: {
    title: "Arduino",
    bg: "black",
    fg: "white",
    icon: <SiArduino />,
  },
  googleplay: {
    title: "Google Play",
    bg: "black",
    fg: "white",
    icon: <SiGoogleplay />,
  },

  reactNative: {
    title: "React Native",
    bg: "black",
    fg: "white",
    icon: <SiReact />,
  },

  redux: {
    title: "Redux",
    bg: "black",
    fg: "white",
    icon: <SiRedux />,
  },

  razorpay: {
    title: "Razorpay",
    bg: "black",
    fg: "white",
    icon: <SiRazorpay />,
  },

  mapIntegration: {
    title: "Map Integration",
    bg: "black",
    fg: "white",
    icon: <SiGooglemaps />,
  },

  stripe: {
    title: "Stripe",
    bg: "black",
    fg: "white",
    icon: <SiStripe />,
  },
  coinbase: {
    title: "Coinbase",
    bg: "black",
    fg: "white",
    icon: <SiCoinbase />,
  },

  rtk: {
    title: "RTK Query",
    bg: "black",
    fg: "white",
    icon: <SiRedux />,
  },

  ads: {
    title: "Ads Integration",
    bg: "black",
    fg: "white",
    icon: <SiGoogleadsense />,
  },

  paypal: {
    title: "Paypal",
    bg: "black",
    fg: "white",
    icon: <SiPaypal />,
  },
  figma: {
    title: "Figma",
    bg: "#1F1F1F",
    fg: "#FFFFFF",
    icon: <SiFigma />,
  },

  uiDesign: {
    title: "UI Design",
    bg: "#E0F7FA",
    fg: "#006064",
    icon: <SiAdobexd />,
  },

  uxResearch: {
    title: "UX Research",
    bg: "#FFF3E0",
    fg: "#E65100",
    icon: <SiSketch />,
  },

  wireframing: {
    title: "Wireframing",
    bg: "#F3E5F5",
    fg: "#6A1B9A",
    icon: <SiInvision />,
  },

  prototyping: {
    title: "Prototyping",
    bg: "#E8F5E9",
    fg: "#1B5E20",
    icon: <SiFramer />,
  },

  designSystems: {
    title: "Design Systems",
    bg: "#E3F2FD",
    fg: "#0D47A1",
    icon: <SiCanva />,
  },


  angular: {
    title: "Angular",
    bg: "black",
    fg: "white",
    icon: <SiAngular />,
  },
  apiIntegration: {
    title: "API Integration",
    bg: "black",
    fg: "white",
    icon: <SiPostman />,
  },
  responsiveDesign: {
    title: "Responsive Design",
    bg: "black",
    fg: "white",
    icon: <MonitorSmartphone />,
  },
  wordpress: {
    title: "WordPress",
    bg: "black",
    fg: "white",
    icon: <SiWordpress />,
  },
  woocommerce: {
    title: "WooCommerce",
    bg: "black",
    fg: "white",
    icon: <SiWoo />,
  },
php: {
  title: "PHP",
  bg: "black",
  fg: "white",
  icon: <SiPhp />,
},
sql: {
  title: "SQL",
  bg: "black",
  fg: "white",
  icon: <SiMysql />,
},

};
export type Project = {

  id: string;
  type: "mobile" | "web";
  category: string;
  title: string;
  src: string;
  video: string;
  screenshots: string[];
  skills: { design: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  playStore?: string;
  appStore?: string;
  apkDownload?: string;
  live?: string;
  github?: string;
  intigrationTechnologies?: string[];
};
const projects: Project[] = [
  {
    id: "sirican-hrms-dashboard",
    type: "web",
    category: "Developed an HRMS Dashboard",
    title: "Sirican HRMS Dashboard",
    live: "https://clockin.sirican.digital/",
    src: "/assets/projects-screenshots/Sirican-dashboard/dashboard.png",
    screenshots: [],
    video: "/assets/projects-screenshots/Sirican-dashboard/Dashboard.mp4",
    intigrationTechnologies: [
      "React.js",
      "Tailwind CSS",
      "Employee Attendance Management",
      "Punch In / Punch Out",
      "Leave Management",
      "Attendance Dashboard",
    ],
    skills: {
      design: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.php,
        PROJECT_SKILLS.apiIntegration,
        PROJECT_SKILLS.responsiveDesign,
      ],
      backend: [],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Sirican HRMS is a full-stack employee management and attendance
            system. I developed the frontend dashboard using React.js and
            Tailwind CSS, along with the backend in PHP. I integrated the
            frontend with PHP APIs and a MySQL database to store, retrieve,
            and manage employee records dynamically. All attendance, punch
            in/out, and leave request data is connected to the backend and
            stored in database tables.
          </TypographyP>

          <TypographyH3 className="my-4 mt-8">
            Key Features
          </TypographyH3>
          <p className="font-mono mb-2">
            1. Employee attendance tracking with database-connected records.
            <br />
            2. Punch in and punch out functionality with records saved in MySQL.
            <br />
            3. Leave request submission and management.
            <br />
            4. Attendance summaries and employee activity views.
            <br />
            5. Dynamic data fetching and updates through PHP APIs.
            <br />
            6. Backend validation and database record management.
            <br />
            7. CRUD operations for attendance and leave records.
          </p>

          <TypographyH3 className="my-4 mt-8">
            Technologies & Backend Implementation
          </TypographyH3>
          <div className="font-mono mb-2">
            1. React.js – Frontend Development.
            <br />
            2. Tailwind CSS – Responsive UI Styling.
            <br />
            3. PHP – Backend Development and API Handling.
            <br />
            4. MySQL – Database Management.
            <br />
            5. REST API Integration – Frontend and Backend Connection.
            <br />
            6. CRUD Operations – Creating, Reading, Updating, and Managing Records.
          </div>

          <ProjectsLinks live={this.live} />
        </div>
      );
    },
  },
  {
  id: "rie-website",
  type: "web",
  category: "Full-Stack Event Management Website",
  title: "RIE 2027",

  live: "https://www.rie2027.co.in/",

  src: "/assets/projects-screenshots/RIE/RIE.png",
  screenshots: ["1.png", "2.png", "3.png"],

  intigrationTechnologies: [
    "React.js Frontend Development",
    "Tailwind CSS Responsive UI",
    "Node.js Backend Development",
    "SQL Database Integration",
    "MySQL Workbench",
    "REST API Integration",
    "Hotel Booking Management System",
    "Database-Based User Authentication",
    "Automated Excel Data Synchronization",
    "Scheduled Data Fetching Every 3 Hours",
    "Dynamic MYEO Activity Management",
    "Frontend and Backend Integration",
  ],

  skills: {
    design: [
      PROJECT_SKILLS.react,
      PROJECT_SKILLS.tailwind,
      PROJECT_SKILLS.node,
      PROJECT_SKILLS.sql,
      PROJECT_SKILLS.apiIntegration,
      PROJECT_SKILLS.responsiveDesign,
    ],
    backend: [],
  },

  video: "/assets/projects-screenshots/RIE/RIE.mp4",

  get content() {
    return (
      <div>
        <TypographyP className="font-mono">
          RIE 2027 is an event management website where I developed
          two major modules: Hotel Booking and MYEO (MyEO). Both
          modules are connected to a Node.js backend and SQL database.
          I worked on frontend development, backend API integration,
          database connectivity, and automated data synchronization
          to manage registered users, hotel bookings, and event-related
          activities dynamically.
        </TypographyP>

        <TypographyH3 className="my-4 mt-8">
          Hotel Booking Module
        </TypographyH3>

        <p className="font-mono mb-2">
          1. Developed two hotel booking pages with complete frontend
          and backend integration.
          <br />
          2. Implemented database-based access control so only users
          whose records exist in the database can access the page.
          <br />
          3. Integrated an Excel sheet with an automated data-fetching
          process that runs every 3 hours.
          <br />
          4. Automatically checks for new entries in the Excel sheet.
          <br />
          5. Newly fetched records are automatically saved in the SQL
          database.
          <br />
          6. Restricted hotel booking form access to eligible registered
          users.
          <br />
          7. Integrated backend APIs for form submission and booking
          data management.
        </p>

        <TypographyH3 className="my-4 mt-8">
          MYEO Module
        </TypographyH3>

        <p className="font-mono mb-2">
          1. Developed the MYEO page to display event-related activities.
          <br />
          2. Connected the page directly with the RIE application.
          <br />
          3. Integrated APIs to fetch and display dynamic activity data.
          <br />
          4. Implemented database connectivity for activity-related
          information.
          <br />
          5. Created dynamic sections to display relevant event
          information.
        </p>

        <TypographyH3 className="my-4 mt-8">
          Backend & Database Implementation
        </TypographyH3>

        <p className="font-mono mb-2">
          1. Node.js – Backend Development and API Handling.
          <br />
          2. SQL – Database Management and Data Storage.
          <br />
          3. MySQL Workbench – Database Queries and Management.
          <br />
          4. REST APIs – Frontend and Backend Communication.
          <br />
          5. Excel Integration – Automated Data Fetching.
          <br />
          6. Scheduled Automation – Synchronization Every 3 Hours.
          <br />
          7. Database Access Control – Registered User Validation.
        </p>

        <TypographyH3 className="my-4 mt-8">
          Technologies Used
        </TypographyH3>

        <div className="font-mono mb-2">
          {this.intigrationTechnologies?.map((tech, index) => (
            <p key={index}>
              {index + 1}. {tech}
            </p>
          ))}
        </div>

        <ProjectsLinks live={this.live} />
      </div>
    );
  },
},
  {
    id: "wedding-website",
    type: "web",
    category: "Developed a Wedding Website",
    title: "Wedding Website",
    live: "https://virajanastasiiawedding.com/",
    src: "/assets/projects-screenshots/wedding-web/wedding-web.png",
    screenshots: [],
    video: "/assets/projects-screenshots/Wedding-web/wedding-web.mp4",
    intigrationTechnologies: [],
    skills: {
      design: [],
      backend: [],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            A wedding website developed using React.js and Tailwind CSS to
            provide guests with an elegant, responsive, and user-friendly
            online experience. I integrated the website form with Google
            Sheets, so all guest submissions are automatically stored in
            Google Sheets for easy access and management.
          </TypographyP>

          <TypographyH3 className="my-4 mt-8">
            Key Features
          </TypographyH3>
          <p className="font-mono mb-2">
            1. Elegant and responsive wedding website design.
            <br />
            2. Wedding details and event information for guests.
            <br />
            3. Interactive form for guest submissions.
            <br />
            4. Google Sheets integration to store form entries automatically.
            <br />
            5. Easy access and management of guest responses.
            <br />
            6. User-friendly experience across desktop and mobile devices.
          </p>

          <TypographyH3 className="my-4 mt-8">
            Technologies & Implementation
          </TypographyH3>
          <div className="font-mono mb-2">
            1. React.js – Frontend Development.
            <br />
            2. Tailwind CSS – Responsive UI Styling.
            <br />
            3. Google Sheets – Storing Guest Form Submissions.
            <br />
            4. Form Integration – Connecting the Website Form with Google Sheets.
            <br />
            5. Responsive Design – Optimized for Different Screen Sizes.
          </div>

          <ProjectsLinks live={this.live} />
        </div>
      );
    },
  },
  {
    id: "hrh-hotels-website",
    type: "web",
    category: "Developed a Hotel Website",
    title: "HRH Hotels Website",
    live: "https://hrhhotels.sirican.digital/",
    src: "/assets/projects-screenshots/HRH/hrh.png",
    screenshots: [],
    video: "/assets/projects-screenshots/HRH/HRH.mp4",
    intigrationTechnologies: [],
    skills: {
      design: [],
      backend: [],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            HRH Hotels is a hotel website developed using React.js and
            Tailwind CSS. I worked on integrating the hotel booking
            functionality with APIs, where hotel details are dynamically
            fetched based on the selected check-in and check-out dates.
            This integration helps display relevant hotel information
            according to the guest selected booking dates.
          </TypographyP>

          <TypographyH3 className="my-4 mt-8">
            Key Features
          </TypographyH3>
          <p className="font-mono mb-2">
            1. Responsive hotel website developed using React.js and Tailwind CSS.
            <br />
            2. Hotel details fetched dynamically through API integration.
            <br />
            3. Check-in and check-out date selection.
            <br />
            4. API integration to retrieve hotel details based on selected dates.
            <br />
            5. Dynamic display of hotel information.
            <br />
            6. User-friendly hotel browsing and booking experience.
            <br />
            7. Responsive layout for desktop and mobile devices.
          </p>

          <TypographyH3 className="my-4 mt-8">
            Technologies & Implementation
          </TypographyH3>
          <div className="font-mono mb-2">
            1. React.js – Frontend Development.
            <br />
            2. Tailwind CSS – Responsive UI Styling.
            <br />
            3. API Integration – Fetching Dynamic Hotel Details.
            <br />
            4. Check-in / Check-out – Date-Based Hotel Data Fetching.
            <br />
            5. Dynamic Data Rendering – Displaying API Response on the Website.
          </div>

          <ProjectsLinks live={this.live} />
        </div>
      );
    },
  }
  , {
    id: "dfurn-ui",
    type: "web",
    category: "Designed a Furniture Website",
    title: "Dfurn ",
    live: "https://dfurn.in",

    src: "/assets/projects-screenshots/dfurn/dfurn.png",
    screenshots: ["1.png", "2.png", "3.png"],

    intigrationTechnologies: [
      "Figma UI/UX Design",
      "Wireframing & Prototyping",
      "Design Systems & Components",
      "User Flow & Journey Mapping",
      "Responsive Web Design",
      "Developer Handoff using Figma Inspect",
    ],

    skills: {
      design: [
        PROJECT_SKILLS.angular,
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.css,
        PROJECT_SKILLS.apiIntegration,
        PROJECT_SKILLS.responsiveDesign,
      ],
      backend: [],
    },

    video: "/assets/projects-screenshots/dfurn/dfurn.mp4",

    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Dfurn is a modern furniture website developed using Angular.
            I worked on the frontend development, creating a clean,
            responsive, and user-friendly interface to showcase furniture
            products. I also integrated APIs to fetch and display dynamic
            data on the website. My contribution focused on frontend
            development and API integration.
          </TypographyP>

          <TypographyH3 className="my-4 mt-8">
            Key Features
          </TypographyH3>
          <p className="font-mono mb-2">
            1. Modern and responsive furniture website interface.
            <br />
            2. Homepage showcasing featured furniture collections and categories.
            <br />
            3. Product listing pages with dynamic data.
            <br />
            4. API integration to fetch and display furniture product details.
            <br />
            5. Clean layouts and easy navigation.
            <br />
            6. Responsive design for desktop, tablet, and mobile devices.
          </p>

          <TypographyH3 className="my-4 mt-8">
            Technologies & Implementation
          </TypographyH3>
          <div className="font-mono mb-2">
            1. Angular – Frontend Development.
            <br />
            2. API Integration – Fetching and Displaying Dynamic Data.
            <br />
            3. HTML – Website Structure.
            <br />
            4. CSS – Styling and Layout.
            <br />
            5. Responsive Design – Cross-Device Compatibility.
          </div>

          <ProjectsLinks live={this.live} />
        </div>
      );
    },
  },
  {
    id: "banyanroots-ui",
    type: "web",
    category: "Designed a Grocery Website",
    title: "Banyanroots ",

    live: "https://banyanroots.in",

    src: "/assets/projects-screenshots/banyanroots/banyanroots.png",
    screenshots: ["1.png", "2.png", "3.png"],

    intigrationTechnologies: [
      "Figma UI/UX Design",
      "Wireframing & Prototyping",
      "Design Systems & Components",
      "User Flow & Journey Mapping",
      "Responsive Web Design",
      "Developer Handoff using Figma Inspect",
    ],

    skills: {
      design: [
        PROJECT_SKILLS.wordpress,
        PROJECT_SKILLS.woocommerce,
        PROJECT_SKILLS.apiIntegration,
        PROJECT_SKILLS.responsiveDesign,
      ],
      backend: [],
    },

    video: "/assets/projects-screenshots/banyanroots/banyanroots.mp4",

    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Banyanroots is a modern e-commerce grocery website developed
            using WordPress. I worked on website development, creating a
            responsive and user-friendly online shopping experience. The
            website includes e-commerce functionality that allows customers
            to browse grocery products, view product details and pricing,
            add items to their cart, and proceed with the shopping process.
            I also integrated APIs to fetch and display dynamic product data.
          </TypographyP>

          <TypographyH3 className="my-4 mt-8">
            Key Features
          </TypographyH3>

          <p className="font-mono mb-2">
            1. E-commerce grocery website with online shopping functionality.
            <br />
            2. Homepage showcasing grocery categories and featured offers.
            <br />
            3. Product listing with product details and pricing.
            <br />
            4. Shopping cart functionality.
            <br />
            5. API integration for fetching dynamic product information.
            <br />
            6. Easy product browsing and navigation.
            <br />
            7. Responsive design for desktop and mobile devices.
          </p>

          <TypographyH3 className="my-4 mt-8">
            Technologies & Implementation
          </TypographyH3>

          <div className="font-mono mb-2">
            1. WordPress – E-commerce Website Development.
            <br />
            2. WooCommerce – Online Shopping Functionality.
            <br />
            3. API Integration – Fetching Dynamic Product Data.
            <br />
            4. HTML & CSS – Website Structure and Styling.
            <br />
            5. Responsive Design – Cross-Device Compatibility.
          </div>

          <ProjectsLinks live={this.live} />
        </div>
      );
    },
  },
  {
    id: "hey-concrete-ui",
    type: "web",
    category: "Developed a Wall Panel Website",
    title: "Hey Concrete",

    live: "https://heyconcrete.com/",

    src: "/assets/projects-screenshots/heyconcrete/heyconcrete.png",
    screenshots: ["1.png", "2.png", "3.png"],

    intigrationTechnologies: [
      "WordPress Website Development",
      "Custom Website Development",
      "Product Showcase & Display",
      "Product Categories & Listings",
      "Responsive Website Design",
      "Contact & Inquiry Form Integration",
      "Website Customization",
      "Cross-Device Compatibility",
    ],

    skills: {
      design: [
        PROJECT_SKILLS.wordpress,
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.css,
        PROJECT_SKILLS.responsiveDesign,
      ],
      backend: [],
    },

    video: "/assets/projects-screenshots/heyconcrete/heyconcrete.mp4",

    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Hey Concrete is a modern wall panel website developed using
            WordPress to showcase premium interior wall panel solutions.
            I worked on website development and customization, creating
            a clean, responsive, and user-friendly interface to display
            product collections, categories, textures, and finishes.
          </TypographyP>

          <TypographyH3 className="my-4 mt-8">
            Key Features
          </TypographyH3>

          <p className="font-mono mb-2">
            1. Modern homepage showcasing premium wall panel products.
            <br />
            2. Product categories and listing sections.
            <br />
            3. Product showcase with textures and finishes.
            <br />
            4. Contact and inquiry sections for customer enquiries.
            <br />
            5. Easy navigation and user-friendly interface.
            <br />
            6. Responsive layout for desktop, tablet, and mobile devices.
          </p>

          <TypographyH3 className="my-4 mt-8">
            Technologies & Implementation
          </TypographyH3>

          <div className="font-mono mb-2">
            {this.intigrationTechnologies?.map((tech, index) => (
              <p key={index}>
                {index + 1}. {tech}
              </p>
            ))}
          </div>

          <ProjectsLinks live={this.live} />
        </div>
      );
    },
  },
  {
    id: "vedanta-law-ui",
    type: "web",
    category: "Developed a Law Firm Website",
    title: "Vedanta Law Chambers",

    live: "https://vedantalawchambers.com/",

    src: "/assets/projects-screenshots/vedanta/vedanta.png",
    screenshots: ["1.png", "2.png", "3.png"],

    intigrationTechnologies: [
      "WordPress Website Development",
      "Custom Website Development",
      "Professional Law Firm Website Layout",
      "Service-Based Website Structure",
      "Attorney Profiles & Information Sections",
      "Contact Form Integration",
      "Website Customization",
      "Responsive Web Design",
    ],

    skills: {
      design: [
        PROJECT_SKILLS.wordpress,
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.css,
        PROJECT_SKILLS.responsiveDesign,
      ],
      backend: [],
    },

    video: "/assets/projects-screenshots/vedanta/vedanta.mp4",

    get content() {
      return (
        <div>
          <TypographyP className="font-mono">
            Vedanta Law Chambers is a professional law firm website
            developed using WordPress. I worked on website development
            and customization, creating a clean, professional, and
            responsive interface that reflects trust and credibility.
            The website showcases legal services, attorney profiles,
            firm information, and contact details with easy navigation.
          </TypographyP>

          <TypographyH3 className="my-4 mt-8">
            Key Features
          </TypographyH3>

          <p className="font-mono mb-2">
            1. Professional homepage showcasing the law firm.
            <br />
            2. Legal services and expertise sections.
            <br />
            3. Attorney profiles and firm information.
            <br />
            4. Contact and consultation inquiry sections.
            <br />
            5. Structured content for easy navigation.
            <br />
            6. Responsive design for desktop, tablet, and mobile devices.
          </p>

          <TypographyH3 className="my-4 mt-8">
            Technologies & Implementation
          </TypographyH3>

          <div className="font-mono mb-2">
            {this.intigrationTechnologies?.map((tech, index) => (
              <p key={index}>
                {index + 1}. {tech}
              </p>
            ))}
          </div>

          <ProjectsLinks live={this.live} />
        </div>
      );
    },
  },


];
export default projects;
