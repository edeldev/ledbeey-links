export const MobileFilters = ({
  filters,
  setTempFilters,
  setMobileFilters,
  clearFilters,
}) => {
  return (
    <div
      className={`md:hidden flex ${filters.category || filters.brand || filters.color || filters.size ? "justify-between" : "justify-center"} items-center p-6`}
    >
      <button
        onClick={() => {
          setTempFilters(filters);
          setMobileFilters(true);
        }}
        className="border border-white/20 cursor-pointer px-6 py-2 text-sm tracking-widest"
      >
        FILTRAR
      </button>
      {(filters.category || filters.brand || filters.color || filters.size) && (
        <button
          type="button"
          onClick={clearFilters}
          className="text-xs cursor-pointer tracking-[0.2em] uppercase text-white/40 hover:text-white transition"
        >
          Limpiar filtros
        </button>
      )}
    </div>
  );
};
