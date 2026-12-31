import Image from "next/image";
import Link from "next/link";

export default function OwnerNote() {
  return (
    <section className="section owner" aria-labelledby="owner-title">
      <div className="container owner-inner">
        <div className="owner-photo">
          <Image
            src="/assets/img/paulo.jpg"
            alt="Paulo Roberto, fundador, com o uniforme azul e amarelo da lavanderia"
            fill
            sizes="(max-width: 900px) 80vw, 400px"
          />
        </div>
        <div className="owner-text">
          <h2 className="section-title" id="owner-title">
            Tem gente de verdade cuidando da sua roupa
          </h2>
          <blockquote>
            <p>
              Fundei a 5 Estrelas em 2018 com apenas uma máquina e o sonho de trazer para Areado a inovação e cuidado com
              roupas que jamais foram vistos.
            </p>
            <footer>
              <strong>Paulo Roberto</strong>, fundador
            </footer>
          </blockquote>
          <Link href="/sobre" className="btn btn--quiet">
            Conhecer nossa história
          </Link>
        </div>
      </div>
    </section>
  );
}
