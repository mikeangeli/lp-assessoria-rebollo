import Image from "next/image"
import { Check, X, ShieldCheck, Target, MessageCircle, TrendingUp, Trophy, Waves, AlertTriangle } from "lucide-react"

const problems = [
  { text: "Achei que sabia nadar", Icon: AlertTriangle },
  { text: "Insegurança na água aberta", Icon: Waves },
  { text: "Técnica inadequada", Icon: X },
  { text: "Falta de progressão", Icon: TrendingUp },
  { text: "Treinos genéricos não funcionam", Icon: Target },
]

const solutions = [
  { text: "Diagnóstico real da sua técnica", Icon: Target },
  { text: "Treinos 100% personalizados", Icon: Waves },
  { text: "Acesso ao WhatsApp pessoal do Thiago", Icon: MessageCircle },
  { text: "Acompanhamento contínuo", Icon: TrendingUp },
  { text: "Ajustes conforme você evolui", Icon: Check },
  { text: "Acompanhamento em competições", Icon: Trophy },
  { text: "Segurança em primeiro lugar", Icon: ShieldCheck },
]

export function ProblemSolutionSection() {
  return (
    <section className="px-6 py-16 md:px-10 md:py-24">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-[30px] lg:grid-cols-2 lg:gap-[60px]">
        {/* Left column - Image */}
        <div className="relative h-[250px] w-full overflow-hidden rounded-2xl shadow-xl ring-1 ring-black/5 md:h-[400px]">
          <Image
            src="/images/open-water-swimming.png"
            alt="Nadador em águas abertas"
            fill
            className="object-cover transition-transform duration-700 hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 600px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
        </div>

        {/* Right column - Content */}
        <div>
          <h2 className="text-3xl font-bold leading-tight text-[#1a1a1a] md:text-5xl text-balance">
            O Problema Real vs Como Thiago Resolve
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Problem */}
            <div className="group relative animate-reveal-up overflow-hidden rounded-2xl border border-[#F3D6D6] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <span className="absolute inset-x-0 top-0 h-1 bg-[#E74C3C]" aria-hidden="true" />
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFE6E6] text-[#E74C3C] transition-transform duration-300 group-hover:scale-110">
                  <X className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold text-[#1a1a1a] md:text-xl">O Problema Real</h3>
              </div>
              <ul className="mt-5 flex flex-col gap-3">
                {problems.map(({ text, Icon }) => (
                  <li key={text} className="flex items-center gap-3 text-sm leading-snug text-[#4a4a4a] md:text-base">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FFE6E6] text-[#E74C3C]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Solution */}
            <div className="group relative animate-reveal-up overflow-hidden rounded-2xl border border-[#CDEFCD] bg-white p-6 shadow-sm transition-all duration-300 [animation-delay:120ms] hover:-translate-y-1 hover:shadow-xl">
              <span className="absolute inset-x-0 top-0 h-1 bg-[#25D366]" aria-hidden="true" />
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E6F7E6] text-[#25D366] transition-transform duration-300 group-hover:scale-110">
                  <Check className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold text-[#1a1a1a] md:text-xl">Como Thiago Resolve</h3>
              </div>
              <ul className="mt-5 flex flex-col gap-3">
                {solutions.map(({ text, Icon }) => (
                  <li key={text} className="flex items-center gap-3 text-sm leading-snug text-[#4a4a4a] md:text-base">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E6F7E6] text-[#25D366]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>{text}</span>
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
