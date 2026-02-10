import { Footer } from "../Footer";
import { LinkItem } from "../ui";

export const Main = () => {
  return (
    <main className="min-h-screen bg-black flex flex-col items-center px-4">
      <section className="mt-24 flex flex-col items-center">
        <img
          src="/Ledbeey.png"
          alt="ledbeey"
          className="w-55 md:w-90 h-auto object-contain"
        />

        <p className="mt-10 font-mono text-xs md:text-[13px] text-balance text-gray-400 tracking-widest uppercase max-w-md text-center">
          Somos una marca dedicada a la selección y venta de ropa de alta
          calidad de las marcas más cotizadas del mercado.
        </p>

        <div className="mt-4 flex items-center gap-4 font-mono text-xs text-gray-400">
          <span>STATUS: ONLINE</span>
          <span className="flex items-center gap-2 text-(--green)">
            <span className="w-2 h-2 rounded-full bg-(--green) animate-pulse" />
            SYSTEM READY
          </span>
        </div>
      </section>

      <section className="mt-10 space-y-4 w-full max-w-2xl">
        <LinkItem link="" title="Grupo de WhatsApp" icon="group" />
        <LinkItem
          link=""
          title="WhatsApp"
          subtitle="CONTACTAME DIRECTAMENTE"
          subtitleColor="text-green-600"
          icon="whatsapp"
          highlight
        />
        <LinkItem
          link=""
          title="Cátalogo"
          subtitle="DESCUBRE LO MÁS NUEVO"
          subtitleColor="text-gray-400"
          icon="catalog"
        />
      </section>

      <Footer />
    </main>
  );
};
