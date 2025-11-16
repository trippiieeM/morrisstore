export type Review = {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  image: string;
  rating: number;
  reviews: Review[];
};

export type CartItem = {
  id: string;
  name:string;
  price: number;
  image: string;
  quantity: number;
};
