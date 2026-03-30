// type CartItem = {
//     id: number;
//     name: string;
//     price: number;
//     quantity: number;
// };
//
// type CartState = {
//     items: CartItem[];
//     couponCode: string | null;
//     discount: number;
// };
//
// type CartAction =
//     | { type: 'ADD_ITEM';       payload: Omit<CartItem, 'quantity'> }
//     | { type: 'REMOVE_ITEM';    payload: { id: number } }
//     | { type: 'UPDATE_QUANTITY'; payload: { id: number; quantity: number } }
//     | { type: 'APPLY_COUPON';   payload: { code: string } }
//     | { type: 'CLEAR_CART' };
//
// function cartReducer(state: CartState, action: CartAction): CartState {    switch (action.type) {
//
//     case 'ADD_ITEM': {
//         const existingIndex = state.items.findIndex(i => i.id === action.payload.id);
//
//         if (existingIndex >= 0) {
//             const updatedItems = state.items.map((item, idx) =>
//                 idx === existingIndex
//                     ? { ...item, quantity: item.quantity + 1 }
//                     : item
//             );
//             return { ...state, items: updatedItems };
//         }
//
//         return {
//             ...state,
//             items: [...state.items, { ...action.payload, quantity: 1 }]
//             //                                            ↑ completes the CartItem shape
//         };
//     }
//
//         default:
//             return state; // ← always return state if action is unrecognised
//     }
// }