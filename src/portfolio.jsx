import React, { useState, useEffect } from "react";

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState("all");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const personalInfo = {
    name: "Sukeshni Santosh Mandavgade",
    title: "Java & Full-Stack Developer",
    email: "msukeshni104@gmail.com",
    location: "Navi Mumbai, Maharashtra, 410208, India",
    bio: "Motivated IT professional with a BCA and MCA, possessing strong skills in software development and database management. Adept at teamwork and communicating technical concepts, eager to apply academic and practical knowledge in the tech industry.",
    github: "https://github.com/msukeshni",
    linkedin: "https://www.linkedin.com/in/sukeshni-mandavgade-b75256253/",
  };

  const experiences = [
    {
      role: "Intern",
      company: "Brainly Hood Technologies Pvt. Limited",
      location: "Amravati",
      duration: "Jan 2025 - Jun 2025",
      points: [
        "Completed an offline internship focusing on web development.",
        "Worked with Java and backend development concepts.",
      ],
    },
    {
      role: "Intern",
      company: "Computer Center, Sant Gadge Baba Amravati University",
      location: "Amravati",
      duration: "Sep 2024 - Oct 2024",
      points: [
        "Worked on configuration of the Admission Module in the e-Samarth platform for multiple university departments.",
        "Assisted in system setup and technical support for university digital services.",
      ],
    },
  ];

  const projects = [
    {
      title: "Employee Management System",
      description:
        "Developed a web-based Employee Management System for managing employee data and department categories. Implemented authentication, employee CRUD operations, and dashboard features.",
      tech: ["React.js", "Node.js", "Express.js", "MySQL"],
      category: "fullstack",
    },
    {
      title: "INQUORA The Blogging Site",
      description:
        "Developed a blogging platform where users can create profiles and publish blog posts. Users can share ideas, articles, and daily blogs on the platform.",
      tech: ["Spring Boot", "Java", "HTML", "CSS", "JavaScript", "MySQL"],
      category: "backend",
    },
    {
      title: "HealthTech Connect: Seamless TeleMedicine And Remote HealthCare",
      description:
        "Developed a telemedicine platform connecting patients and doctors for remote consultation.",
      tech: ["JSP", "Apache Tomcat", "HTML", "CSS", "JavaScript", "MySQL"],
      category: "frontend",
    },
  ];

  const skills = {
    languages: ["Java", "NodeJs", "JavaScript", "HTML", "CSS"],
    frameworks: [
      "Spring",
      "Spring Boot",
      "RESTful APIs",
      "Microservices",
      "Spring MVC",
    ],
    tools: [
      "MySQL",
      "Swagger",
      "Postman",
      "Eclipse",
      "Git",
      "GitHub",
      "VS Code",
      "STS",
    ],
  };

  // Link-style Certifications Data
  const certifications = [
    {
      title: "Responsive Web Design Developer Certification",
      issuer: "freeCodeCamp",
      date: "Nov 2025",
      url: "https://freecodecamp.org/certification/m_sukeshni/responsive-web-design-v9",
    },
    {
      title: "Software Engineering Job Simulation",
      issuer: "Accenture / Forage",
      date: "Jan 2025",
      url: "https://drive.google.com/drive/folders/1v980HgDWYEUNRYOFvSxjvtumTlXN2CuW",
    },
    {
      title: "React with Redux Tutorial",
      issuer: "Infosys Springboard",
      date: "nov 2025",
      url: "https://drive.google.com/drive/folders/1v980HgDWYEUNRYOFvSxjvtumTlXN2CuW",
    },
    {
      title: "Java Servlets Tutorial",
      issuer: "Infosys Springboard",
      date: "Mar 2024",
      url: "https://drive.google.com/drive/folders/1v980HgDWYEUNRYOFvSxjvtumTlXN2CuW",
    },
    {
      title: "Python A-Z - Learn Python Programming",
      issuer: "Infosys Springboard",
      date: "Mar 2024",
      url: "https://drive.google.com/drive/folders/1v980HgDWYEUNRYOFvSxjvtumTlXN2CuW",
    },
    {
      title: "Complete Python Tutorial For Beginners to Expert",
      issuer: "Udemy",
      date: "Nov 2023",
      url: "https://drive.google.com/drive/folders/1v980HgDWYEUNRYOFvSxjvtumTlXN2CuW",
    },
    {
      title: "Communication Skills",
      issuer: "TCS iON",
      date: "Mar 2024",
      url: "https://drive.google.com/drive/folders/1v980HgDWYEUNRYOFvSxjvtumTlXN2CuW",
    },
  ];

  const filteredProjects =
    activeTab === "all"
      ? projects
      : projects.filter((p) => p.category === activeTab);

  const dynamicStyles = {
    hero: {
      ...styles.hero,
      padding: isMobile ? "60px 16px 40px 16px" : "80px 24px 60px 24px",
    },
    name: {
      ...styles.name,
      fontSize: isMobile ? "2rem" : "2.8rem",
    },
    contactContainer: {
      ...styles.contactContainer,
      flexDirection: isMobile ? "column" : "row",
      gap: isMobile ? "10px" : "24px",
      alignItems: "center",
    },
    btnGroup: {
      ...styles.btnGroup,
      flexDirection: isMobile ? "column" : "row",
      width: isMobile ? "100%" : "auto",
    },
    projectHeaderContainer: {
      ...styles.projectHeaderContainer,
      flexDirection: isMobile ? "column" : "row",
      alignItems: isMobile ? "flex-start" : "center",
    },
    expHeader: {
      ...styles.expHeader,
      flexDirection: isMobile ? "column" : "row",
      alignItems: isMobile ? "flex-start" : "center",
      gap: isMobile ? "4px" : "10px",
    },
    eduHeader: {
      ...styles.eduHeader,
      flexDirection: isMobile ? "column" : "row",
      alignItems: isMobile ? "flex-start" : "center",
      gap: isMobile ? "6px" : "0",
    },
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={dynamicStyles.hero}>
        <div style={styles.heroContent}>
          <div style={styles.badge}>Available for Opportunities</div>
          <h1 style={dynamicStyles.name}>{personalInfo.name}</h1>
          <p style={styles.tagline}>{personalInfo.title}</p>
          <p style={styles.bio}>{personalInfo.bio}</p>
          <div style={dynamicStyles.contactContainer}>
            <span style={styles.contactItem}>📍 {personalInfo.location}</span>
            <span style={styles.contactItem}>
              ✉️{" "}
              <a href={`mailto:${personalInfo.email}`} style={styles.link}>
                {personalInfo.email}
              </a>
            </span>
          </div>
          <div style={dynamicStyles.btnGroup}>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              style={styles.primaryBtn}
            >
              Connect on LinkedIn
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              style={styles.secondaryBtn}
            >
              View GitHub
            </a>
          </div>
        </div>
      </header>

      <main style={styles.mainContent}>
        {/* Experience Section */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Professional Experience</h2>
          <div style={styles.timeline}>
            {experiences.map((exp, index) => (
              <div key={index} style={styles.timelineItem}>
                <div style={styles.timelineDot}></div>
                <div style={styles.experienceCard}>
                  <div style={dynamicStyles.expHeader}>
                    <h3 style={styles.expRole}>{exp.role}</h3>
                    <span style={styles.expDuration}>{exp.duration}</span>
                  </div>
                  <h4 style={styles.expCompany}>
                    {exp.company}{" "}
                    <span style={styles.locationTag}>| {exp.location}</span>
                  </h4>
                  <ul style={styles.expPoints}>
                    {exp.points.map((pt, i) => (
                      <li key={i} style={styles.expPoint}>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Dynamic Project Showroom */}
        <section style={styles.section}>
          <div style={dynamicStyles.projectHeaderContainer}>
            <h2 style={styles.sectionTitle}>Featured Projects</h2>
            <div style={styles.tabContainer}>
              <button
                onClick={() => setActiveTab("all")}
                style={
                  activeTab === "all" ? styles.activeTabBtn : styles.tabBtn
                }
              >
                All
              </button>
              <button
                onClick={() => setActiveTab("fullstack")}
                style={
                  activeTab === "fullstack"
                    ? styles.activeTabBtn
                    : styles.tabBtn
                }
              >
                Full Stack
              </button>
              <button
                onClick={() => setActiveTab("backend")}
                style={
                  activeTab === "backend" ? styles.activeTabBtn : styles.tabBtn
                }
              >
                Spring Boot
              </button>
              <button
                onClick={() => setActiveTab("frontend")}
                style={
                  activeTab === "frontend" ? styles.activeTabBtn : styles.tabBtn
                }
              >
                Web Dev
              </button>
            </div>
          </div>

          <div style={styles.projectGrid}>
            {filteredProjects.map((proj, idx) => (
              <div key={idx} style={styles.projectCard}>
                <h3 style={styles.projectTitle}>{proj.title}</h3>
                <p style={styles.projectDescription}>{proj.description}</p>
                <div style={styles.techStack}>
                  {proj.tech.map((t, i) => (
                    <span key={i} style={styles.techBadge}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills Layout */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Technical Expertise</h2>
          <div style={styles.skillsContainer}>
            <div style={styles.skillsCard}>
              <h3 style={styles.skillsCardTitle}>Languages & Web</h3>
              <div style={styles.techStack}>
                {skills.languages.map((skill, i) => (
                  <span key={i} style={styles.skillPill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div style={styles.skillsCard}>
              <h3 style={styles.skillsCardTitle}>Frameworks & Architecture</h3>
              <div style={styles.techStack}>
                {skills.frameworks.map((skill, i) => (
                  <span key={i} style={styles.skillPillSecondary}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div style={styles.skillsCard}>
              <h3 style={styles.skillsCardTitle}>Tools & DBs</h3>
              <div style={styles.techStack}>
                {skills.tools.map((skill, i) => (
                  <span key={i} style={styles.skillPill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Link-Style Certifications Section */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Certifications</h2>
          <div style={styles.certListContainer}>
            {certifications.map((cert, i) => (
              <div key={i} style={styles.certListItem}>
                <span style={styles.certBullet}>🏅</span>
                <div style={styles.certTextContainer}>
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noreferrer"
                    style={styles.certLink}
                  >
                    {cert.title}
                  </a>
                  <span style={styles.certListSubtext}>
                    • {cert.issuer} ({cert.date})
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education Timeline Cards */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Education</h2>
          <div style={styles.educationGrid}>
            <div style={styles.educationCard}>
              <div style={dynamicStyles.eduHeader}>
                <span style={styles.eduYear}>2023 - 2025</span>
                <span style={styles.scoreBadge}>CGPA: 8.95</span>
              </div>
              <h3 style={styles.eduDegree}>
                Master of Computer Applications (MCA)
              </h3>
              <p style={styles.eduSchool}>
                Sant Gadge Baba Amravati University
              </p>
            </div>
            <div style={styles.educationCard}>
              <div style={dynamicStyles.eduHeader}>
                <span style={styles.eduYear}>2020 - 2023</span>
                <span style={styles.scoreBadge}>84.74%</span>
              </div>
              <h3 style={styles.eduDegree}>
                Bachelor of Computer Applications (BCA)
              </h3>
              <p style={styles.eduSchool}>
                College of Management & Computer Science, Yavatmal
              </p>
            </div>
            <div style={styles.educationCard}>
              <div style={dynamicStyles.eduHeader}>
                <span style={styles.eduYear}>2018 - 2020</span>
                <span style={styles.scoreBadge}>79.23%</span>
              </div>
              <h3 style={styles.eduDegree}>Higher Secondary Education (HSC)</h3>
              <p style={styles.eduSchool}>Amravati Board</p>
            </div>
            <div style={styles.educationCard}>
              <div style={dynamicStyles.eduHeader}>
                <span style={styles.eduYear}>2017 - 2018</span>
                <span style={styles.scoreBadge}>91.80%</span>
              </div>
              <h3 style={styles.eduDegree}>Secondary School Education (SSC)</h3>
              <p style={styles.eduSchool}>Amravati Board</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer style={styles.footer}>
        <p style={styles.footerText}>
          Designed & Developed by {personalInfo.name}
        </p>
        <p style={styles.footerSubText}></p>
      </footer>
    </div>
  );
}

// Base styles using auto-wrapping CSS structures
const styles = {
  container: {
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
    backgroundColor: "#F8FAFC",
    color: "#1E293B",
    minHeight: "100vh",
    lineHeight: "1.6",
  },
  hero: {
    background: "linear-gradient(135deg, #EEF2F6 0%, #E2E8F0 100%)",
    textAlign: "center",
    borderBottom: "1px solid #E2E8F0",
  },
  heroContent: {
    maxWidth: "800px",
    margin: "0 auto",
  },
  badge: {
    display: "inline-block",
    backgroundColor: "#E0E7FF",
    color: "#4F46E5",
    padding: "6px 14px",
    borderRadius: "20px",
    fontSize: "0.85rem",
    fontWeight: "600",
    marginBottom: "20px",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  name: {
    fontWeight: "800",
    color: "#0F172A",
    margin: "0 0 10px 0",
    letterSpacing: "-0.5px",
  },
  tagline: {
    fontSize: "1.25rem",
    color: "#4F46E5",
    fontWeight: "600",
    margin: "0 0 20px 0",
  },
  bio: {
    fontSize: "1rem",
    color: "#475569",
    maxWidth: "650px",
    margin: "0 auto 24px auto",
  },
  contactContainer: {
    display: "flex",
    justifyContent: "center",
    wrap: "wrap",
    marginBottom: "30px",
    fontSize: "0.95rem",
    color: "#64748B",
  },
  contactItem: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  link: {
    color: "#4F46E5",
    textDecoration: "none",
    fontWeight: "500",
  },
  btnGroup: {
    display: "flex",
    gap: "12px",
    justifyContent: "center",
  },
  primaryBtn: {
    backgroundColor: "#4F46E5",
    color: "#FFFFFF",
    padding: "12px 24px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "600",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(79, 70, 229, 0.25)",
    cursor: "pointer",
  },
  secondaryBtn: {
    backgroundColor: "#FFFFFF",
    color: "#1E293B",
    padding: "12px 24px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "600",
    textAlign: "center",
    border: "1px solid #CBD5E1",
    cursor: "pointer",
  },
  mainContent: {
    maxWidth: "1000px",
    margin: "0 auto",
    padding: "40px 16px",
  },
  section: {
    marginBottom: "50px",
  },
  sectionTitle: {
    fontSize: "1.6rem",
    fontWeight: "700",
    color: "#0F172A",
    margin: "0 0 20px 0",
  },
  timeline: {
    borderLeft: "2px solid #E2E8F0",
    paddingLeft: "20px",
    marginLeft: "10px",
  },
  timelineItem: {
    position: "relative",
    marginBottom: "24px",
  },
  timelineDot: {
    position: "absolute",
    left: "-27px",
    top: "6px",
    width: "12px",
    height: "12px",
    borderRadius: "50%",
    backgroundColor: "#4F46E5",
    border: "3px solid #F8FAFC",
  },
  experienceCard: {
    backgroundColor: "#FFFFFF",
    padding: "20px",
    borderRadius: "12px",
    border: "1px solid #E2E8F0",
  },
  expHeader: {
    display: "flex",
    justifyContent: "space-between",
  },
  expRole: {
    fontSize: "1.15rem",
    fontWeight: "700",
    color: "#0F172A",
    margin: 0,
  },
  expDuration: {
    backgroundColor: "#F1F5F9",
    color: "#475569",
    padding: "4px 10px",
    borderRadius: "6px",
    fontSize: "0.85rem",
    fontWeight: "500",
    alignSelf: "flex-start",
  },
  expCompany: {
    fontSize: "0.95rem",
    color: "#4F46E5",
    fontWeight: "600",
    margin: "6px 0 12px 0",
  },
  locationTag: {
    color: "#94A3B8",
    fontSize: "0.85rem",
    fontWeight: "normal",
  },
  expPoints: {
    margin: 0,
    paddingLeft: "16px",
    color: "#475569",
  },
  expPoint: {
    marginBottom: "6px",
    fontSize: "0.9rem",
  },
  projectHeaderContainer: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    marginBottom: "20px",
  },
  tabContainer: {
    display: "flex",
    gap: "4px",
    backgroundColor: "#F1F5F9",
    padding: "4px",
    borderRadius: "8px",
  },
  tabBtn: {
    background: "none",
    border: "none",
    padding: "6px 12px",
    borderRadius: "6px",
    color: "#64748B",
    cursor: "pointer",
    fontWeight: "500",
    fontSize: "0.85rem",
  },
  activeTabBtn: {
    background: "#FFFFFF",
    border: "none",
    padding: "6px 12px",
    borderRadius: "6px",
    color: "#4F46E5",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "0.85rem",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
  },
  projectGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
    gap: "20px",
  },
  projectCard: {
    backgroundColor: "#FFFFFF",
    border: "1px solid #E2E8F0",
    borderRadius: "12px",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
  projectTitle: {
    fontSize: "1.15rem",
    fontWeight: "700",
    color: "#0F172A",
    margin: "0 0 10px 0",
  },
  projectDescription: {
    fontSize: "0.9rem",
    color: "#475569",
    marginBottom: "16px",
  },
  techStack: {
    display: "flex",
    flexWrap: "wrap",
    gap: "6px",
  },
  techBadge: {
    backgroundColor: "#F8FAFC",
    color: "#475569",
    border: "1px solid #E2E8F0",
    padding: "2px 6px",
    borderRadius: "4px",
    fontSize: "0.75rem",
  },
  skillsContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  },
  skillsCard: {
    backgroundColor: "#FFFFFF",
    border: "1px solid #E2E8F0",
    borderRadius: "12px",
    padding: "20px",
  },
  skillsCardTitle: {
    fontSize: "1.05rem",
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: "12px",
  },
  skillPill: {
    backgroundColor: "#EEF2F6",
    color: "#334155",
    padding: "4px 10px",
    borderRadius: "20px",
    fontSize: "0.8rem",
  },
  skillPillSecondary: {
    backgroundColor: "#E0E7FF",
    color: "#4F46E5",
    padding: "4px 10px",
    borderRadius: "20px",
    fontSize: "0.8rem",
  },
  certListContainer: {
    backgroundColor: "#FFFFFF",
    border: "1px solid #E2E8F0",
    borderRadius: "12px",
    padding: "24px 20px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  certListItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: "12px",
  },
  certBullet: {
    fontSize: "1.1rem",
    lineHeight: "1.4",
  },
  certTextContainer: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "6px",
  },
  certLink: {
    color: "#4F46E5",
    textDecoration: "none",
    fontWeight: "600",
    fontSize: "1rem",
    cursor: "pointer",
  },
  certListSubtext: {
    color: "#64748B",
    fontSize: "0.9rem",
  },
  educationGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
  },
  educationCard: {
    backgroundColor: "#FFFFFF",
    border: "1px solid #E2E8F0",
    borderRadius: "12px",
    padding: "20px",
  },
  eduHeader: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "10px",
  },
  eduYear: {
    color: "#64748B",
    fontWeight: "600",
    fontSize: "0.85rem",
  },
  scoreBadge: {
    backgroundColor: "#F0FDF4",
    color: "#16A34A",
    fontWeight: "700",
    padding: "2px 6px",
    borderRadius: "6px",
    fontSize: "0.8rem",
  },
  eduDegree: {
    fontSize: "1.05rem",
    fontWeight: "700",
    color: "#0F172A",
    margin: "0 0 4px 0",
  },
  eduSchool: {
    fontSize: "0.9rem",
    color: "#475569",
    margin: 0,
  },
  footer: {
    borderTop: "1px solid #E2E8F0",
    backgroundColor: "#FFFFFF",
    padding: "24px 16px",
    textAlign: "center",
  },
  footerText: {
    margin: "0 0 4px 0",
    fontWeight: "600",
    color: "#334155",
    fontSize: "0.95rem",
  },
  footerSubText: {
    margin: 0,
    fontSize: "0.8rem",
    color: "#94A3B8",
  },
};
