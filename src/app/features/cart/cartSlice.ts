import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { IProduct } from "../../../interfaces";
import { productIsExist } from "../../../utils/functions";
import type { RootState } from "../../store";



interface CartState {
    cartItems: IProduct[];
}

const initialState: CartState = {
    cartItems: [],
}

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addItemAction: (state, action: PayloadAction<IProduct>) => {
            state.cartItems = productIsExist(state.cartItems, action.payload);
        }
    }
});

export const { addItemAction } = cartSlice.actions;
export const cartSelector = (state: RootState) => state.cart;

export default cartSlice.reducer;