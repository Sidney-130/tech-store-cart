import { CartSlice } from "@/store/cartSlice";
import { UserSlice } from "@/store/UserSlice";

export type Store = UserSlice & CartSlice;
