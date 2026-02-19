export const Header = () => {
  return (
    <section className="h-100 flex items-center justify-center overflow-hidden py-12">
      <div className="flex flex-col items-center gap-8">
        <img
          src="ledbeey.webp"
          alt="logo"
          className="w-60 h-8 aspect-square mb-10"
        />
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-extralight tracking-[0.2em] md:tracking-[0.4em]">
            CATÁLOGO
          </h1>
          <p className="mt-3 text-sm tracking-[0.3em] text-white/60">
            ROPA DE ALTA CALIDAD
          </p>
        </div>
      </div>
    </section>
  );
};
