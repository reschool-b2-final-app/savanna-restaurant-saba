// types/index.ts
// ეს ფაილი ინახავს ყველა TypeScript interface-ს
 
// კატეგორია (მაგ: სალათები, მთავარი კერძები, სასმელები)
export interface Category {
  id:          number;
  name:        string;   // 'სალათები'
  slug:        string;   // 'salatebi' (URL-ში გამოყენება)
  description: string;
}
 
// მენიუს კერძი
export interface MenuItem {
  id:          number;
  name:        string;   // 'ბაქლავა'
  description: string;
  price:       number;   // 12.50
  imageUrl:    string;
  categoryId:  number;   // Category-ს id
  available:   boolean;  // ხელმისაწვდომია?
}
 
// შეკვეთის ერთი პოზიცია
export interface OrderItem {
  menuItemId: number;
  name:       string;
  price:      number;
  quantity:   number;   // რამდენი?
}
 
// მთლიანი შეკვეთა
export interface Order {
  id:         number;
  items:      OrderItem[];
  total:      number;
  status:     'pending' | 'confirmed' | 'done';
  createdAt:  string;
}
// API response-ის ტიპი
export interface ApiResponse<T> {
  success: boolean;
  data:    T;
  error?:  string;  // optional - შეცდომის შემთხვევაში
}


