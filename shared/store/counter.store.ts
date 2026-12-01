// export const counterSlice = createSlice({
//     name: 'counter',
//     // `createSlice` will infer the state type from the `initialState` argument
//     initialState,
//     reducers: {
//       increment: state => {
//         // Redux Toolkit allows us to write "mutating" logic in reducers. It
//         // doesn't actually mutate the state because it uses the Immer library,
//         // which detects changes to a "draft state" and produces a brand new
//         // immutable state based off those changes.
//         // Also, no return statement is required from these functions.
//         state.value += 1
//       },
//       decrement: state => {
//         state.value -= 1
//       },
//       // Use the PayloadAction type to declare the contents of `action.payload`
//       incrementByAmount: (state, action: PayloadAction<number>) => {
//         state.value += action.payload
//       }
//     }
//   })
  
//   // Action creators are generated for each case reducer function
//   export const { increment, decrement, incrementByAmount } = counterSlice.actions
  
//   // Other code such as selectors can use the imported `RootState` type
//   export const selectCount = (state: RootState) => state.counter.value
  
//   export default counterSlice.reducer

import { create } from 'zustand'

type CounterStore = {
    count: number;
    inc: () => void;
    dec: () => void;
}

const useCounterStore = create<CounterStore>((set) => ({
    count: 1, // initial state
    inc: () => set((state: { count: number }) => ({ count: state.count + 1 })), // increment function
    dec: () => set((state: { count: number }) => ({ count: state.count - 1 })), // decrement function
}))

export default useCounterStore;