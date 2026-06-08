/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Vaishnavi A R",
  title: "Hi all, I'm Vaishnavi A R",
  subTitle: emoji(
    "Full Stack Java Developer with 1+ year of experience at Infosys, specializing in Java, Spring Boot, Angular, React.js, SQL, and cloud technologies. Passionate about building scalable applications, automating workflows, and delivering efficient solutions. Experienced in software development, DevOps practices, and machine learning projects, with a strong focus on continuous learning and innovation."
  ),
  resumeLink:
    "https://drive.google.com/drive/folders/1d9RwxoFGum4YR_2jlbWLdmSmOBD7MCaG?q=sharedwith:public%20parent:1d9RwxoFGum4YR_2jlbWLdmSmOBD7MCaG",
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/VaishnaviAR",
  linkedin: "https://www.linkedin.com/in/vaishnavi-a-r-174a08244/",
  gmail: "vaishnaviar31@gmail.com",
  gitlab: "",
  facebook: "",
  medium: "",
  stackoverflow: "",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle:
    "I build scalable Java full-stack applications and cloud-native solutions.",
  skills: [
    emoji("⚡ Build reliable backend services with Java and Spring Boot"),
    emoji(
      "⚡ Create responsive front-end applications using Angular and React.js"
    ),
    emoji(
      "⚡ Design RESTful APIs, SQL databases, and cloud deployments with AWS/GCP"
    ),
    emoji(
      "⚡ Automate workflows with Docker, Kubernetes, Jenkins, and CI/CD practices"
    ),
    emoji(
      "⚡ Apply machine learning concepts and data structures for intelligent solutions"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "Java",
      fontAwesomeClassname: "fab fa-java"
    },
    {
      skillName: "Spring Boot",
      fontAwesomeClassname: "fas fa-leaf"
    },
    {
      skillName: "React.js",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "Angular",
      fontAwesomeClassname: "fab fa-angular"
    },
    {
      skillName: "SQL",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "AWS",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "GCP",
      fontAwesomeClassname: "fab fa-google"
    },
    {
      skillName: "Docker",
      fontAwesomeClassname: "fab fa-docker"
    },
    {
      skillName: "Kubernetes",
      fontAwesomeClassname: "fab fa-kubernetes"
    },
    {
      skillName: "Jenkins",
      fontAwesomeClassname: "fab fa-jenkins"
    },
    {
      skillName: "Linux",
      fontAwesomeClassname: "fab fa-linux"
    },
    {
      skillName: "REST APIs",
      fontAwesomeClassname: "fas fa-code"
    },
    {
      skillName: "DSA",
      fontAwesomeClassname: "fas fa-brain"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Nitte Meenakshi Institute Of Technology",
      logo: require("./assets/images/nitteLogo2.jpg"),
      subHeader: "Bachelor of Engineering in Information Science",
      duration: "2021 - 2025",
      desc: "Completed a rigorous full-stack engineering program with a focus on software development, cloud computing, and project-driven learning.",
      descBullets: [
        "Achieved a strong academic record while leading hands-on projects in web development and machine learning."
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Full Stack Development",
      progressPercentage: "85%"
    },
    {
      Stack: "Cloud & DevOps",
      progressPercentage: "75%"
    },
    {
      Stack: "Machine Learning",
      progressPercentage: "70%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "System Engineer",
      company: "Infosys Ltd.",
      companylogo: require("./assets/images/infosys-logo2.jpg"),
      date: "July 2025 – Present",
      desc: "Handling full-stack development, building and maintaining enterprise applications.",
      descBullets: [
        "Designing and deploying scalable solutions using Java, Spring Boot, MySQL, and React.",
        "Collaborating with cross-functional teams in an Agile environment to ensure code quality and performance."
      ]
    },
    {
      role: "Software Engineering Intern",
      company: "Infosys Ltd.",
      companylogo: require("./assets/images/infosys-logo2.jpg"),
      date: "February 2025 – June 2025",
      desc: "Completed a 5-month internship at Infosys with hands-on experience in Java Full Stack Development.",
      descBullets: [
        "Worked on RESTful APIs, database integration, and front-end components using Angular, React, and Bootstrap.",
        "Gained exposure to SDLC, debugging, and software engineering best practices."
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Projects",
  subtitle:
    "A selection of projects demonstrating full-stack development, cloud deployment, and machine learning integration.",
  projects: [
    {
      image: require("./assets/images/saayaHealthLogo.webp"),
      projectName: "Power Manager Telemetry",
      projectDesc:
        "Developed a predictive maintenance model using machine learning to analyze telemetry data from Intel Power Gadget and psutil.",
      footerLink: [
        {
          name: "View Project",
          url: "https://github.com/VaishnaviAR"
        }
      ]
    },
    {
      image: require("./assets/images/nextuLogo.webp"),
      projectName: "Skill Builder Platform",
      projectDesc:
        "Built a mentor-mentee session booking platform using Spring Boot backend and Angular frontend with dynamic UI and CRUD operations.",
      footerLink: [
        {
          name: "View Project",
          url: "https://github.com/VaishnaviAR"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Academic performance and leadership experience showcasing dedication to technology and cloud engineering.",

  achievementsCards: [
    {
      title: "Top 5% of Batch",
      subtitle:
        "Secured a 9.2 CGPA in B.E. Information Science, ranking among the top 5% of the class.",
      image: require("./assets/images/topper.webp"),
      imageAlt: "Academic Achievement",
      footerLink: []
    },
    {
      title: "Technical Club Leader",
      subtitle:
        "Led Cloudzilla technical club to organize cloud workshops, sessions, and community events.",
      image: require("./assets/images/GDSCclub.png"),
      imageAlt: "Leadership Achievement",
      footerLink: []
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "I currently do not have published blogs, but I am building one soon.",
  displayMediumBlogs: false, // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I currently do not have public talks, but I am preparing to share my technical experience soon."
  ),

  talks: [],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle:
    "I currently do not have a podcast, but I am open to sharing knowledge in the future.",

  // Please Provide with Your Podcast embeded Link
  podcast: [],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+91 8310006801",
  email_address: "vaishnaviar31@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "",
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
