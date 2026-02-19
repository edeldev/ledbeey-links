export const NoResults = () => {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-20">
      <div className="w-24 h-24 rounded-full bg-white/10 flex items-center justify-center mb-6">
        <span className="text-4xl text-white/50">😔</span>
      </div>
      <h2 className="text-2xl text-white/70 mb-2 tracking-wider uppercase">
        No hay resultados
      </h2>
      <p className="text-sm text-white/40 text-center max-w-xs">
        Lo sentimos, no encontramos productos que coincidan con tus filtros.
        Intenta modificar tus opciones.
      </p>
    </div>
  );
};
