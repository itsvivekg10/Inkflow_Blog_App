import { configureStore } from "@reduxjs/toolkit"
import authSlice from "./feature/auth/authSlice"
import postSlice from "./feature/post/postSlice"
export const store = configureStore({
    reducer:{
        auth:authSlice,
        post:postSlice
    }
})