
import {createSlice } from '@reduxjs/toolkit'

const userSlice = createSlice({
     name : 'user',

     initialState:{
        user:  null,
        isLoggedIn: false,
     },
     reducers:{
        login:(state , action)=>{     //state means current data,action means data to be recieved
            state.user = action.payload;
            state.isLoggedIn = true;
        },
        logout:(state)=>{
            state.user = null;
            state.isLoggedIn = false;
        }
     }
})

export const {login , logout} = userSlice.actions
//means export login,logout from action object to be used in components

export  default userSlice.reducer//export reducer to be used in store