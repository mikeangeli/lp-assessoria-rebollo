import Image from "next/image"
import { ArrowDown } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative flex min-h-[500px] w-full items-center justify-center overflow-hidden md:min-h-[600px]">
      {/* Imagem de fundo */}
      <Image
        src="/images/open-water-swimming.png"
        alt="Nadador praticando natação em águas abertas no mar aberto"
        fill
        priority
        className="object-cover"
      />

      {/* Overlay escuro */}
      <div className="absolute inset-0 z-10 bg-black/50" aria-hidden="true" />

      {/* Conteúdo */}
      <div className="relative z-20 flex flex-col items-center justify-center px-4 py-[30px] text-center md:px-10 md:py-10">
        <h1 className="max-w-4xl text-balance text-[44px] font-bold leading-tight text-white [text-shadow:0_2px_4px_rgba(0,0,0,0.5)] md:text-[64px] md:leading-tight">
          Não é só nadar. É dominar águas abertas.
        </h1>

        <p className="mt-5 max-w-[800px] text-pretty text-base font-normal leading-relaxed text-white [text-shadow:0_2px_4px_rgba(0,0,0,0.5)] md:text-xl">
          Assessoria online personalizada para nadadores e triatletas que querem evoluir de verdade em águas abertas.
          Com acompanhamento real e ajustes constantes.
        </p>

        <div className="mt-10 flex w-full flex-col items-center gap-[15px] sm:w-auto sm:flex-row sm:gap-5">
          <a
            href="#contato"
            className="w-full rounded-lg bg-[#25D366] px-6 py-[14px] text-lg font-bold text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:shadow-xl sm:w-auto sm:px-10 sm:py-4"
          >
            Conversar com Thiago
          </a>
          <a
            href="#metodologia"
            className="w-full rounded-lg border-2 border-white px-6 py-[14px] text-lg font-bold text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:shadow-xl sm:w-auto sm:px-10 sm:py-4"
          >
            Ver metodologia
          </a>
        </div>
      </div>

      {/* Indicador de scroll */}
      <a
        href="#metodologia"
        aria-label="Rolar para baixo"
        className="absolute bottom-[30px] left-1/2 z-20 hidden -translate-x-1/2 animate-bounce text-white md:block"
      >
        <ArrowDown className="h-8 w-8" />
      </a>
    </section>
  )
}
