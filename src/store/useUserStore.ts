import { create } from "zustand";
import { IUser } from "../types";

interface UserState {
  user: IUser | null;
  setUser: (user: IUser | null) => void;
  updatePremium: (isPremium: boolean) => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  updatePremium: (isPremium) => 
    set((state) => ({ 
      user: state.user ? { ...state.user, isPremium } : null 
    })),
}));
