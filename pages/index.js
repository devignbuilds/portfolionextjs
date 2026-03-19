import Navbar from "../components/Navbar";
import styles from "../styles/Home.module.css";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className={styles.container}>
        <Image
          src="/Logo.png"
          width={200}
          height={200}
          className={styles.image}
          alt="Logo"
        />

        <h1 className={styles.name}>Devign</h1>
        <p className={styles.subtitle}>Creative Developer & Motion Designer</p>
      </div>
    </>
  );
}
