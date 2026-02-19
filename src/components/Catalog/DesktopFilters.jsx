import { filterItems } from "../../utils/filterItems";

export const DesktopFilters = ({
  filters,
  setFilters,
  uniqueValues,
  clearFilters,
}) => {
  return (
    <div className="hidden md:block pb-10 border-b border-white/10 backdrop-blur-md">
      <div className="flex justify-center items-end gap-10">
        {filterItems.map((filter) => (
          <select
            key={filter.id}
            value={filters[filter.value]}
            onChange={(e) =>
              setFilters({ ...filters, [filter.value]: e.target.value })
            }
            className="bg-transparent border-b border-white/20 pb-2 text-sm tracking-widest uppercase focus:outline-none"
          >
            <option value="">All {filter.label}</option>
            {uniqueValues(filter.value).map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        ))}
      </div>
      <div className="flex justify-center mt-10">
        {(filters.category ||
          filters.brand ||
          filters.color ||
          filters.size) && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs tracking-widest uppercase text-white/40 hover:text-white transition cursor-pointer"
          >
            Limpiar filtros
          </button>
        )}
      </div>
    </div>
  );
};
