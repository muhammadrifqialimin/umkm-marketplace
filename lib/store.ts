import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  category: string;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],

  addItem: (item) =>
    set((state) => {
      const existingItem = state.items.find((i) => i.id === item.id);
      if (existingItem) {
        return {
          items: state.items.map((i) =>
            i.id === item.id
              ? { ...i, quantity: i.quantity + item.quantity }
              : i
          ),
        };
      }
      return { items: [...state.items, item] };
    }),

  removeItem: (id) =>
    set((state) => ({
      items: state.items.filter((i) => i.id !== id),
    })),

  updateQuantity: (id, quantity) =>
    set((state) => {
      if (quantity <= 0) {
        return { items: state.items.filter((i) => i.id !== id) };
      }
      return {
        items: state.items.map((i) => (i.id === id ? { ...i, quantity } : i)),
      };
    }),

  clearCart: () => set({ items: [] }),

  getTotalPrice: () => {
    const state = get();
    return state.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  },
}));

interface User {
  id: string;
  email: string;
  name: string;
  role?: string;
  phone?: string;
  address?: string;
  businessName?: string;
  businessType?: string;
  businessSize?: string;
}

interface AuthStore {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => void;
  register: (email: string, password: string, name: string) => void;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isLoggedIn: false,

      login: (email, password) => {
        const storedUser = localStorage.getItem(`user_${email}`);
        if (storedUser) {
          const user = JSON.parse(storedUser);
          set({ user, isLoggedIn: true });
        } else {
          console.error("User tidak ditemukan");
        }
      },

      register: (email, password, name) => {
        const user: User = {
          id: `user_${Date.now()}`,
          email,
          name,
        };
        localStorage.setItem(`user_${email}`, JSON.stringify(user));
        set({ user, isLoggedIn: true });
      },

      logout: () => {
        set({ user: null, isLoggedIn: false });
      },

      updateProfile: (data: Partial<User>) => {
        const state = get();
        if (!state.user) {
          console.error("No user logged in");
          return;
        }

        const updatedUser = { ...state.user, ...data };

        // Update di localStorage
        if (state.user.email) {
          localStorage.setItem(
            `user_${state.user.email}`,
            JSON.stringify(updatedUser)
          );
        }

        set({ user: updatedUser });
      },
    }),
    {
      name: "auth-storage",
    }
  )
);
