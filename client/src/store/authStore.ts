import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { persist, createJSONStorage } from "zustand/middleware";

// enum types
export enum Status {
  otp = "otp",
  confirm = "confirm",
  verify = "verify",
  reset = "reset",
  none = "none",
}

// types
type State = {
  phone: string | null;
  token: string | null;
  status: Status.none;
};

const initialState: State = {
  phone: null,
  token: null,
  status: Status.none,
};

type Action = {
  setAuth: (phone: string, token: string, status: Status) => void;
};

const useAuthStore = create(() => (
    
));
