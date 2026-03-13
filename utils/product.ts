export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  quantity?: number;

};



export type CartItem = Product & {
  quantity: number;
}

export type CartContextType = {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;

}
declare global {
  interface Window {
    PaystackPop: any;
  }
}