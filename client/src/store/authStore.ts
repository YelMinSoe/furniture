import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { persist, createJSONStorage } from "zustand/middleware";

// enum types
export const Status = {
  otp: "otp",
  confirm: "confirm",
  verify: "verify",
  reset: "reset",
  none: "none",
} as const;
export type Status = (typeof Status)[keyof typeof Status];
// types
type State = {
  phone: string | null;
  token: string | null;
  status: Status;
};
type Action = {
  setAuth: (phone: string, token: string, status: Status) => void;
  clearAuth: () => void;
};

// Initialize values by the null values
const initialState: State = {
  phone: null,
  token: null,
  status: Status.none,
};

const useAuthStore = create<State & Action>()(
  persist(
    immer((set) => ({
      ...initialState,
      setAuth: (phone, token, status) =>
        set((state) => {
          state.phone = phone;
          state.token = token;
          state.status = status;
        }),
      clearAuth: () => set(initialState),
    })),
    {
      name: "auth-credentials", // key for sessionStorage or localStorage
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);

export default useAuthStore;
