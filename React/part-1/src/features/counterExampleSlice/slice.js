import { createSlice } from "@reduxjs/toolkit";

// earlier we needed action.type and swtch cases in usereducer but here we dont need because here we have got the functions
const counterExampleSlice = createSlice({
    name: 'counter',   // name: name of the slice
    initialState:{     // initialState: initial value and this can be anything
        value:0
    },
    reducers:{ // each reducer is going to be function
        increment: (state)=> { // here there is no action because no need of it
            state.value= state.value + 1;
        },
        decrement: (state)=> { // redux toolkit allows us to mutate the reducer that means we dont have to return the state
            state.value= state.value - 1;
        },
        incrementByValue: (state,action)=> {// here we need action
            state.value= state.value + action.payload;
        }
    }
})
// once we creAte the slice it gives us property called actions
// all the reducer function are now a actions
// so now we have to export all these actions

export const {increment, decrement, incrementByValue} = counterExampleSlice.actions;

// now we have to export default all the reducers so that we can connect it to the store
export default counterExampleSlice.reducer;
