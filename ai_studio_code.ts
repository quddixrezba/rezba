export interface Product {
  id: string;
  name: string;
  price: number;
  displayPrice: string;
  category: string;
  description?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface DeliveryDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  zip: string;
}

export interface Order {
  id: string;
  date: string;
  items: Product[];
  total: number;
  status: 'processing' | 'shipped' | 'delivered';
  delivery?: DeliveryDetails;
}

export interface User {
  name: string;
  email: string;
  password?: string;
  cart: Product[];
  orders: Order[];
}