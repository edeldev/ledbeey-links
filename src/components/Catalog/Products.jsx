export const Products = ({ product, index }) => {
  const generateWhatsAppLink = (product) => {
    const message = `Hola, quiero comprar el siguiente producto:%0AMarca: ${product.brand}%0AColor: ${product.color}%0ATalla: ${product.size}%0ACantidad: 1%0APrecio: ${product.price}`;
    return `https://wa.me/528123697420?text=${message}`;
  };

  return (
    <a
      key={product.id}
      href={generateWhatsAppLink(product)}
      target="_blank"
      className={`group cursor-pointer transition-all duration-500 ${index % 3 === 0 ? "lg:mt-16" : ""}`}
    >
      <div className="relative overflow-hidden rounded-2xl bg-white/5 border border-white/10">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-105 object-cover transition duration-700 group-hover:scale-110"
        />
      </div>
      <div className="mt-4 flex flex-col gap-1">
        <h2 className="text-sm tracking-[0.25em] uppercase">{product.name}</h2>
        <p className="text-xs text-white/50 tracking-widest mb-2">
          {product.brand}
        </p>
        <p className="text-xs text-white/50 tracking-widest">
          Color: {product.color} | Talla: {product.size}
        </p>
        <p className="text-sm tracking-widest mt-1">{product.price}</p>
        <span className="text-xs text-green-500 cursor-pointer mt-2 uppercase hover:underline w-fit">
          Pedirlo por WhatsApp
        </span>
      </div>
    </a>
  );
};
