export interface Product {
  id: number;
  title: string;
  image: string;
  price: number;
  stock?: number;
  quantity: number;
}

// stock is optional so that is why we have used a question mark with that
