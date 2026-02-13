export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Wireless Headphones",
    description: "Premium noise-cancelling headphones with 30-hour battery life.",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
  },
  {
    id: "2",
    name: "Smart Watch Pro",
    description: "Advanced fitness tracking, heart rate monitoring, and GPS.",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
  },
  {
    id: "3",
    name: "Ergonomic Office Chair",
    description: "Designed for comfort and productivity with lumbar support.",
    price: 349.99,
    image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=500&q=80",
  },
  {
    id: "4",
    name: "Mechanical Keyboard",
    description: "RGB backlit mechanical keyboard with tactile switches.",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b91add1?w=500&q=80",
  },
  {
    id: "5",
    name: "Gaming Mouse",
    description: "High-precision gaming mouse with programmable buttons.",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80",
  },
  {
    id: "6",
    name: "4K Monitor",
    description: "27-inch 4K UHD monitor with IPS panel and reduced bezels.",
    price: 449.99,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80",
  },
];
