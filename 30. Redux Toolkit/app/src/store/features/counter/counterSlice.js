import { createSlice } from "@reduxjs/toolkit";

const initialState= {
        value : 0,
        name:'mkl'
    }

const counterSlice = createSlice({
    name : 'counter',
    initialState,
    reducers:{
        increment: (state,action)=>{
            state.value += 1
        },
        decrement: (state,action)=>{
            state.value -= 1
        },
        chnageByValue: (state,action)=>{
            state.value = action.payload
        },
        chnageName: (state,action)=>{
            state.name = action.payload
        },
    }
    
})


export const {increment,decrement,chnageByValue,chnageName} = counterSlice.actions

export default counterSlice.reducer