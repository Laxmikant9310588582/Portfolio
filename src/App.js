import React, { useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink, AppWindow } from 'lucide-react';
import { documents } from './assets';
const App  = () => {
  const [activeSection, setActiveSection] = useState('About');

  // Sample data - replace with your own information
  const personalInfo = {
    name: "Laxmikant",
    title: "Web Developer",
    email: "laxmikant2880@gmail.com",
    phone: "+91 9310588582 ",
    location: "Faridabad,Haryana",
    github: "https://github.com/Laxmikant9310588582",
    linkedin: "www.linkedin.com/in/laxmikant-sharma-7a99b9234",
  };

  const projects = [
    {
      id: 1,
      title: "IMDB CLONE",
      description: "Users can search for movies by entering keywords. The app fetches matching movies from an external API . Displays movie details including title, year of release, and plot summary. Built using HTML, CSS, and JavaScript for a responsive and user-friendly interface.",
      technologies: ["HTML", "CSS", "JAVASCRIPT", ],
      github: "https://github.com/Laxmikant9310588582/IMDB-clone",  
    },
    {
      id: 2,
      title: "PLACEMENT CELL",
      description: "Only the admin can add student details, add interview listings, and enroll students in interviews. 	Allows downloading all data in CSV format for easy access and analysis. 	Built using  JavaScript, Bootstrap, and HTML.", 
      technologies: ["HTML", "JAVAScript", "CSS"],
      github: "https://github.com/Laxmikant9310588582/PlacementCell-main",
    },
    {
      id: 3,
      title: "ALARM CLOCK",
      description: "Alarm clock project involves creating a device or application that displays the current time and can be set to trigger an alert (usually an audible alarm) at a specific time",
      technologies: ["JavaScript", "HTML", "CSS"],
      github: "https://github.com/Laxmikant9310588582/Alarm-Clock",
     
    }
  ];

  const skills = [
    "JavaScript", "React", "Node.js", "HTML/CSS",
    "Git",  
  ];

  // Styles object
  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#ffffff',
      fontFamily: 'Arial, sans-serif'
    },
    nav: {
      backgroundColor: '#ffffff',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 10
    },
    navContainer: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 1rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem'
    },
    navBrand: {
      fontWeight: 'bold',
      fontSize: '1.25rem',
      color: '#1f2937'
    },
    navLinks: {
      display: 'flex',
      gap: '1.5rem'
    },
    navButton: {
      padding: '0.5rem 0.75rem',
      borderRadius: '0.375rem',
      border: 'none',
      cursor: 'pointer',
      textTransform: 'capitalize',
      transition: 'all 0.3s ease',
      backgroundColor: 'transparent'
    },
    navButtonActive: {
      backgroundColor: '#3b82f6',
      color: '#ffffff'
    },
    navButtonInactive: {
      color: '#6b7280'
    },
    section: {
      padding: '4rem 0'
    },
    sectionAlt: {
      padding: '4rem 0',
      backgroundColor: '#f9fafb'
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 1rem'
    },
    containerSmall: {
      maxWidth: '800px',
      margin: '0 auto',
      padding: '0 1rem',
      textAlign: 'center'
    },
    avatar: {
      width: '8rem',
      height: '8rem',
      backgroundColor: '#d1d5db',
      borderRadius: '50%',
      margin: '0 auto 1.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '2.5rem',
      fontWeight: 'bold',
      color: '#6b7280'
    },
    title: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      color: '#1f2937',
      marginBottom: '0.5rem'
    },
    subtitle: {
      fontSize: '1.25rem',
      color: '#3b82f6',
      marginBottom: '1.5rem'
    },
    sectionTitle: {
      fontSize: '2rem',
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: '3rem',
      color: '#1f2937'
    },
    description: {
      fontSize: '1.125rem',
      color: '#6b7280',
      lineHeight: '1.7',
      maxWidth: '600px',
      margin: '0 auto'
    },
      downloadButton :{ 
fontSize:20,
backgroundColor:'#ff0000',
color:'#ffffff',
paddingLeft:30,
paddingRight:30,
paddingTop:15,
paddingBottom:15,
marginTop:30,
borderRadius:30,
border:1,
borderColor:'#ff0000',
      
    },
    grid: {
      display: 'grid',
      gap: '2rem'
    },
    gridMd: {
      display: 'grid',
      gap: '2rem',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))'
    },
    gridSkills: {
      display: 'grid',
      gap: '1rem',
      gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))'
    },
    card: {
      backgroundColor: '#ffffff',
      borderRadius: '0.5rem',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      overflow: 'hidden',
      transition: 'box-shadow 0.3s ease'
    },
    cardContent: {
      padding: '1.5rem'
    },
    cardTitle: {
      fontSize: '1.25rem',
      fontWeight: 'bold',
      marginBottom: '0.75rem',
      color: '#1f2937'
    },
    cardDescription: {
      color: '#6b7280',
      marginBottom: '1rem',
      lineHeight: '1.6'
    },
    techTags: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.5rem',
      marginBottom: '1rem'
    },
    techTag: {
      padding: '0.25rem 0.75rem',
      backgroundColor: '#dbeafe',
      color: '#1d4ed8',
      borderRadius: '9999px',
      fontSize: '0.875rem'
    },
    cardLinks: {
      display: 'flex',
      gap: '1rem'
    },
    link: {
      display: 'flex',
      alignItems: 'center',
      color: '#6b7280',
      textDecoration: 'none',
      transition: 'color 0.3s ease'
    },
    linkHover: {
      color: '#3b82f6'
    },
    skillCard: {
      backgroundColor: '#ffffff',
      padding: '1rem',
      borderRadius: '0.5rem',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
      textAlign: 'center',
      transition: 'box-shadow 0.3s ease'
    },
    contactInfo: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      alignItems: 'center',
      marginBottom: '2rem'
    },
    contactInfoMd: {
      display: 'flex',
      flexDirection: 'row',
      gap: '2rem',
      alignItems: 'center',
      marginBottom: '2rem',
      flexWrap: 'wrap',
      justifyContent: 'center'
    },
    socialLinks: {
      display: 'flex',
      justifyContent: 'center',
      gap: '1.5rem'
    },
    profileImage:{
      height:200,
      borderRadius:'20%',
      width:200
    }
    
  };

  const downloadResume= ()=>{
    const link = document.createElement('a');
    link.href = documents.resume;
    link.download = 'LaxmikantResume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

  }

 

  const Navigation = () => (
    <nav style={styles.nav}>
      <div style={styles.navContainer}>
        <div style={styles.navBrand}>{personalInfo.name}</div>
        <div style={styles.navLinks}>
          {['About', 'Projects', 'Skills', 'Contact'].map((section) => (
            <button
              key={section}
              onClick={() => setActiveSection(section)}
              style={{
                ...styles.navButton,
                ...(activeSection === section ? styles.navButtonActive : styles.navButtonInactive)
              }}
              onMouseEnter={(e) => {
                if (activeSection !== section) {
                  e.target.style.color = '#3b82f6';
                }
              }}
              onMouseLeave={(e) => {
                if (activeSection !== section) {
                  e.target.style.color = '#6b7280';
                }
              }}
            >
              {section}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );

  const AboutSection = () => (
    <section style={styles.sectionAlt}>
      <div style={styles.containerSmall}>
        <div style={styles.avatar}>
         <img style={styles.profileImage} src ={documents.profile}></img>
        </div>
        <h1 style={styles.title}>{personalInfo.name}</h1>
        <p style={styles.subtitle}>{personalInfo.title}</p>
        <p style={styles.description}>
          Aspiring Web developer with expertise in the MERN stack, skilled in crafting responsive interfaces, building scalable backends, and designing RESTful APIs. Committed to delivering clean, maintainable code and optimizing performance. Eager to contribute to dynamic teams and innovative projects. 

        </p>
        <button style={styles.downloadButton} onClick={()=>downloadResume()}> Download Resume </button>
      </div>
    </section>
  );

  const ProjectsSection = () => (
    <section style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.sectionTitle}>My Projects</h2>
        <div style={styles.gridMd}>
          {projects.map((project) => (
            <div 
              key={project.id} 
              style={styles.card}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
              }}
            >
              <div style={styles.cardContent}>
                <h3 style={styles.cardTitle}>{project.title}</h3>
                <p style={styles.cardDescription}>{project.description}</p>
                <div style={styles.techTags}>
                  {project.technologies.map((tech, index) => (
                    <span key={index} style={styles.techTag}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div style={styles.cardLinks}>
                  <a 
                    href={project.github} 
                    style={styles.link}
                    onMouseEnter={(e) => e.target.style.color = '#3b82f6'}
                    onMouseLeave={(e) => e.target.style.color = '#6b7280'}
                  >
                    <Github size={16} style={{marginRight: '0.25rem'}} /> Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const SkillsSection = () => (
    <section style={styles.sectionAlt}>
      <div style={styles.container}>
        <h2 style={styles.sectionTitle}>Skills & Technologies</h2>
        <div style={styles.gridSkills}>
          {skills.map((skill, index) => (
            <div 
              key={index} 
              style={styles.skillCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
              }}
            >
              <span style={{fontWeight: '500', color: '#374151'}}>{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const ContactSection = () => (
    <section style={styles.section}>
      <div style={styles.containerSmall}>
        <h2 style={styles.sectionTitle}>Get In Touch</h2>
        <p style={{...styles.description, marginBottom: '2rem'}}>
          I'm always open to discussing new opportunities and interesting projects.
        </p>
        <div style={styles.ContactInfoMd}>

          <a 
            href={`mailto:${personalInfo.email}`} 
            style={styles.link}
            onMouseEnter={(e) => e.target.style.color = '#3b82f6'}
            onMouseLeave={(e) => e.target.style.color = '#6b7280'}
          >
            <Mail style={{marginRight: '0.5rem'}} /> {personalInfo.email}
          </a>
          <a 
            href={`tel:${personalInfo.phone}`} 
            style={styles.link}
            onMouseEnter={(e) => e.target.style.color = '#3b82f6'}
            onMouseLeave={(e) => e.target.style.color = '#6b7280'}
          >
            <Phone style={{marginRight: '0.5rem'}} /> {personalInfo.phone}
          </a>
          <div style={styles.link}>
            <MapPin style={{marginRight: '0.5rem'}} /> {personalInfo.location}
          </div>
        </div>
        <div style={styles.socialLinks}>
          <a 
            href={personalInfo.github} 
            style={styles.link}
            onMouseEnter={(e) => e.target.style.color = '#3b82f6'}
            onMouseLeave={(e) => e.target.style.color = '#6b7280'}
          >
            <Github size={24} />
          </a>
          <a 
            href={personalInfo.linkedin} 
            style={styles.link}
            onMouseEnter={(e) => e.target.style.color = '#3b82f6'}
            onMouseLeave={(e) => e.target.style.color = '#6b7280'}
          >
            <Linkedin size={24} />
          </a>
        </div>
      </div>
    </section>
  );

  const renderSection = () => {
    switch(activeSection) {
      case 'About':
        return <AboutSection />;
      case 'Projects':
        return <ProjectsSection />;
      case 'Skills':
        return <SkillsSection />;
      case 'Contact':
        return <ContactSection />;
      default:
        return <AboutSection />;

      
    }
  };

  return (
    <div style={styles.container}>
      <Navigation />
      {renderSection()}
    </div>
  );
};

export default App;