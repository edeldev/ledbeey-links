import { Footer, LinkItem } from "../../components";

export const Home = () => {
  return (
    <main className="min-h-screen bg-black flex flex-col items-center px-4">
      <section className="mt-24 flex flex-col items-center">
        <img
          src="/Ledbeey.png"
          alt="ledbeey"
          className="w-58 h-auto object-contain"
        />

        <p className="mt-10 font-mono text-[10px] md:text-xs text-balance text-gray-400 tracking-widest uppercase max-w-md text-center">
          Somos una marca dedicada a la selección y venta de ropa de alta
          calidad de las marcas más cotizadas del mercado.
        </p>

        <div className="mt-4 flex items-center gap-4 font-mono text-xs text-gray-400">
          <span>STATUS: ONLINE</span>
          <span className="flex items-center gap-2 text-green-500">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            SYSTEM READY
          </span>
        </div>
      </section>

      <section className="mt-10 space-y-4 w-full max-w-2xl">
        <LinkItem
          link="https://chat.whatsapp.com/G2391QTL4ZFJvgmktAQVd5?mode=gi_t"
          title="Grupo de WhatsApp"
          icon="group"
          external
        />
        <LinkItem
          link="https://wa.me/528123697420?text=Hola%2C%20me%20interesa%20un%20producto%20de%20tu%20tienda%2C%20%C2%BFme%20puedes%20dar%20m%C3%A1s%20informaci%C3%B3n%3F"
          title="WhatsApp"
          subtitle="CONTACTAME DIRECTAMENTE"
          subtitleColor="text-green-600"
          icon="whatsapp"
          highlight
          external
        />

        <LinkItem
          link="/catalog"
          title="Catálogo"
          subtitle="DESCUBRE LO MÁS NUEVO"
          subtitleColor="text-gray-400"
          icon="catalog"
        />
      </section>

      <Footer />
    </main>
  );
};
