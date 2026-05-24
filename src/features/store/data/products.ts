export type Product = {
  id: string;
  name: string;
  price: number;
  modelImage: string;
  productImage: string;
  color: string;
  colorHex: string;
  sizes: string[];
};

export const products: Product[] = [
  {
    id: "camisa-negra",
    name: "CAMISETA DE ALGODÓN OVERSIZED FIT",
    price: 89900,
    modelImage: "/imagenes/hombre-camisa-negra.png",
    productImage: "/imagenes/camisa-negra.png",
    color: "Negro",
    colorHex: "#1A1A1A",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  },
  {
    id: "camisa-morada",
    name: "CAMISETA DE ALGODÓN OVERSIZED FIT",
    price: 89900,
    modelImage: "/imagenes/hombre-camisa-morada.png",
    productImage: "/imagenes/camisa-morada.png",
    color: "Morado",
    colorHex: "#6B21A8",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  },
  {
    id: "camisa-blanca",
    name: "CAMISETA DE ALGODÓN OVERSIZED FIT",
    price: 89900,
    modelImage: "/imagenes/hombre-camisa-blanco.png",
    productImage: "/imagenes/camisa-blanca.png",
    color: "Blanco",
    colorHex: "#E5E5E5",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  },
  {
    id: "camisa-roja",
    name: "CAMISETA DE ALGODÓN OVERSIZED FIT",
    price: 89900,
    modelImage: "/imagenes/hombre-camisa-roja.png",
    productImage: "/imagenes/camisa-roja.png",
    color: "Rojo",
    colorHex: "#C8212F",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  },
];

export const formatPrice = (price: number) =>
  `$${price.toLocaleString("es-CO")}`;
