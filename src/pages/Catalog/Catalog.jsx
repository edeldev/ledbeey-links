import { useState } from "react";
import {
  DesktopFilters,
  Header,
  MobileFilters,
  ModalMobileFilters,
  NoResults,
  Products,
} from "../../components";
import { products } from "../../utils";

export const Catalog = () => {
  const [filters, setFilters] = useState({
    category: "",
    brand: "",
    color: "",
    size: "",
  });
  const [tempFilters, setTempFilters] = useState(filters);
  const [mobileFilters, setMobileFilters] = useState(false);

  const uniqueValues = (key) => [...new Set(products.map((p) => p[key]))];

  const filteredProducts = products.filter(
    (product) =>
      (!filters.category || product.category === filters.category) &&
      (!filters.brand || product.brand === filters.brand) &&
      (!filters.color || product.color === filters.color) &&
      (!filters.size || product.size === filters.size),
  );

  const clearFilters = () => {
    const empty = { category: "", brand: "", color: "", size: "" };
    setFilters(empty);
    setTempFilters(empty);
  };

  return (
    <main className="min-h-screen bg-[#0f0f0f] text-white w-full">
      <Header />

      <DesktopFilters
        filters={filters}
        setFilters={setFilters}
        uniqueValues={uniqueValues}
        clearFilters={clearFilters}
      />

      <MobileFilters
        filters={filters}
        setTempFilters={setTempFilters}
        setMobileFilters={setMobileFilters}
        clearFilters={clearFilters}
      />

      {mobileFilters && (
        <ModalMobileFilters
          setTempFilters={setTempFilters}
          uniqueValues={uniqueValues}
          tempFilters={tempFilters}
          clearFilters={clearFilters}
          setFilters={setFilters}
          setMobileFilters={setMobileFilters}
        />
      )}

      <section className="px-6 md:px-20 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product, index) => (
              <Products product={product} index={index} />
            ))
          ) : (
            <NoResults />
          )}
        </div>
      </section>
    </main>
  );
};
