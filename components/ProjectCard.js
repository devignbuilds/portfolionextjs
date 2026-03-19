import Image from "next/image";

export default function ProjectCard({ title, desc, image }) {
  return (
    <div
      style={{
        background: "#111",
        padding: "15px",
        borderRadius: "12px",
        border: "1px solid #222",
        transition: "0.3s",
      }}
    >
      <h3 style={{ marginTop: "10px" }}>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}
