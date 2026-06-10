import Image from "next/image"
import { Check, X } from "lucide-react"

const problems = [
  "Achei que sabia nadar",
  "Segurança na água aberta",
  "Técnica inadequada",
  "Falta de progressão",
  "Treinos genéricos não funcionam",
]

const solutions = [
  "Diagnóstico real da sua técnica",
  "Treinos 100% personalizados",
  "Acesso ao WhatsApp pessoal do Thiago",
  "Acompanhamento contínuo",
  "Ajustes conforme evolui",
  "Acompanhamento em competições",
  "Segurança em primeiro lugar",
]

export function ProblemSolutionSection() {
  return (
    <section className="px-6 py-16 md:px-10 md:py-24">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-[30px] lg:grid-cols-2 lg:gap-[60px]">
        {/* Left column - Image */}
        <div className="relative h-[250px] w-full overflow-hidden rounded-xl shadow-lg md:h-[400px]">
          <Image
            src="/images/open-water-swimming.png"
            alt="Nadador em águas abertas"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 600px"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* Right column - Content */}
        <div>
          <h2 className="text-3xl font-bold leading-tight text-[#1a1a1a] md:text-5xl text-balance">
            O Problema Real vs Como Thiago Resolve
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-[30px] md:grid-cols-2">
            {/* Problem */}
            <div className="rounded-lg bg-[#FFE6E6] p-5">
              <h3 className="flex items-center gap-2 text-xl font-bold text-[#1a1a1a] md:text-2xl">
                <X className="h-6 w-6 shrink-0 text-[#E74C3C]" aria-hidden="true" />O Problema Real:
              </h3>
              <ul className="mt-4 flex flex-col gap-3">
                {problems.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-[1.8] text-[#E74C3C] md:text-base">
                    <X className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Solution */}
            <div className="rounded-lg bg-[#E6F7E6] p-5">
              <h3 className="flex items-center gap-2 text-xl font-bold text-[#1a1a1a] md:text-2xl">
                <Check className="h-6 w-6 shrink-0 text-[#25D366]" aria-hidden="true" />
                Como Thiago Resolve:
              </h3>
              <ul className="mt-4 flex flex-col gap-3">
                {solutions.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-[1.8] text-[#25D366] md:text-base">
                    <Check className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
