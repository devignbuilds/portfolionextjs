import Navbar from "../components/Navbar";
import ProjectCard from "../components/ProjectCard";
import styles from "../styles/Projects.module.css";

export default function Projects({ projects }) {
  return (
    <>
      <Navbar />
      <div className={styles.container}>
        <h1>Projects</h1>

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </>
  );
}

export async function getServerSideProps() {
  const projects = [
    {
      title: "Portfolio Website",
      desc: "Modern Next.js portfolio",
    },
    {
      title: "Cyberpunk UI",
      desc: "Futuristic interface design",
    },
  ];

  return { props: { projects } };
}
