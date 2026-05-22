
import { configureStore , combineReducers } from "@reduxjs/toolkit";
import userReducer from "./userSlice"
import themeReducer from './themeSlice'
import { persistReducer , persistStore } from 'redux-persist'
import storage from 'redux-persist/es/storage';

const rootReducer = combineReducers({//combining Reducers
    user : userReducer,
    theme : themeReducer,
})

//Redux setting for data that how to save in store with name(root) and in storage
const persistConfig  = { 
    key : "root",
    storage:storage,
}

//means manages state and stores in localStorage
const persistedReducer = persistReducer(
    persistConfig,rootReducer, 
)

//creating actual store
export const store = configureStore({
    reducer:persistedReducer,

    middleware:(getDefaultMiddleware)=>
        getDefaultMiddleware({
            serializableCheck:false,
        })
    
})

export const persistor = persistStore(store);