import { filterItems } from "../../utils/filterItems";

export const ModalMobileFilters = ({
  setTempFilters,
  uniqueValues,
  tempFilters,
  clearFilters,
  setFilters,
  setMobileFilters,
}) => {
  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-xl z-50 p-8 overflow-y-auto min-h-dvh">
      <div className="flex justify-between items-center mb-12">
        <h2 className="text-sm tracking-[0.3em] uppercase">Filtrar</h2>
        <button
          type="button"
          onClick={() => setMobileFilters(false)}
          className="text-white/40 hover:text-white transition cursor-pointer text-xs tracking-widest"
        >
          Cerrar
        </button>
      </div>

      {filterItems.map((filter) => (
        <div key={filter.id} className="mb-8">
          <p className="text-xs uppercase tracking-widest mb-4 text-white/40">
            {filter.label}
          </p>
          <div className="flex flex-wrap gap-3">
            {uniqueValues(filter.value).map((value) => {
              const active = tempFilters[filter.value] === value;
              return (
                <button
                  key={value}
                  onClick={() =>
                    setTempFilters({
                      ...tempFilters,
                      [filter.value]: active ? "" : value,
                    })
                  }
                  className={`px-4 py-2 text-xs tracking-widest cursor-pointer uppercase border transition ${active ? "border-white bg-white text-black" : "border-white/20 text-white/60 hover:border-white"}`}
                >
                  {value}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <div className="mt-12 flex flex-col gap-4">
        <button
          onClick={() => {
            setFilters(tempFilters);
            setMobileFilters(false);
          }}
          className="w-full border cursor-pointer border-white py-3 text-xs tracking-[0.3em] uppercase hover:bg-white hover:text-black transition"
        >
          Aplicar filtros
        </button>
        <button
          onClick={clearFilters}
          className="w-full text-xs cursor-pointer tracking-[0.3em] uppercase text-white/40 hover:text-white transition"
        >
          Limpiar filtros
        </button>
      </div>
    </div>
  );
};
