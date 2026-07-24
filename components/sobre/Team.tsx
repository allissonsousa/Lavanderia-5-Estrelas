import Image from "next/image";
import { Star, Award } from "lucide-react";
import Reveal from "../layout/Reveal";

const TEAM = [
  {
    name: "Roseli Gomes",
    role: "Co-Diretora",
    since: "desde 2021",
    icon: Star,
    photo: "/assets/img/roseli.jpg",
    quote:
      '"Meu papel é garantir a continuidade das operações e que cada serviço seja finalizado com um sorriso no rosto de cada cliente."',
  },
  {
    name: "Paulo Roberto",
    role: "Fundador e Diretor",
    since: "desde 2018",
    icon: Award,
    photo: "/assets/img/paulo.jpg",
    lead: true,
    quote:
      '"Fundei a 5 Estrelas em 2018 com apenas uma máquina e o sonho de trazer para Areado a inovação e cuidado com roupas que jamais foram vistos."',
  },
  {
    name: "Sandra Mara",
    role: "Auxiliar de serviço",
    since: "desde 2025",
    icon: Star,
    photo: "/assets/img/sandra.jpg",
    quote:
      '"Minha missão é deixar cada roupa bem dobrada e passada, pensando sempre no bem estar de cada cliente e família."',
  },
];

export default function Team() {
  return (
    <section className="section section--alt" id="equipe" aria-label="Nossa equipe">
      <div className="container">
        <Reveal className="section-header section-header--center">
          <span className="badge">As pessoas por trás</span>
          <h2 className="section-title">Conheça nossa <span>equipe</span></h2>
          <p className="section-subtitle">Profissionais apaixonados que colocam cuidado em cada peça que passa por nossas mãos.</p>
        </Reveal>
        <div className="team-grid">
          {TEAM.map((member, i) => (
            <Reveal className={`team-card ${member.lead ? "team-card--lead" : ""}`} delay={((i % 3) + 1) as 1 | 2 | 3} key={member.name}>
              <div className="team-card-photo">
                <Image src={member.photo} alt={member.name} fill sizes="(max-width: 768px) 100vw, 33vw" />
                <div className="team-card-overlay">
                  <p>{member.quote}</p>
                </div>
              </div>
              <div className="team-card-body">
                <div className="team-card-name">{member.name}</div>
                <div className="team-card-role">{member.role}</div>
                <div className="team-card-since">
                  <member.icon size={14} /> {member.since}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
