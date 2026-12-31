import Image from "next/image";
import SectionHeader from "../ui/SectionHeader";

const TEAM = [
  {
    name: "Paulo Roberto",
    role: "Fundador e diretor, desde 2018",
    photo: "/assets/img/paulo.jpg",
    position: "50% 12%",
    quote:
      "Fundei a 5 Estrelas em 2018 com apenas uma máquina e o sonho de trazer para Areado a inovação e cuidado com roupas que jamais foram vistos.",
  },
  {
    name: "Roseli Gomes",
    role: "Codiretora, desde 2021",
    photo: "/assets/img/roseli.jpg",
    position: "30% 15%",
    quote:
      "Meu papel é garantir a continuidade das operações e que cada serviço seja finalizado com um sorriso no rosto de cada cliente.",
  },
  {
    name: "Sandra Mara",
    role: "Auxiliar de serviço, desde 2025",
    photo: "/assets/img/sandra.jpg",
    position: "65% 55%",
    quote:
      "Minha missão é deixar cada roupa bem dobrada e passada, pensando sempre no bem-estar de cada cliente e família.",
  },
];

export default function Team() {
  return (
    <section className="section section--butter" id="equipe" aria-label="Nossa equipe">
      <div className="container">
        <SectionHeader title="Quem recebe a sua roupa" />
        <ul className="team">
          {TEAM.map((member) => (
            <li key={member.name}>
              <div className="team-photo">
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  sizes="(max-width: 900px) 100vw, 360px"
                  style={{ objectPosition: member.position }}
                />
              </div>
              <h3>{member.name}</h3>
              <p className="team-role">{member.role}</p>
              <blockquote>{member.quote}</blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
