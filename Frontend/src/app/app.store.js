import { configureStore } from "@reduxjs/toolkit";
import AuthReducer from "../features/auth/auth.slice";


const store = configureStore({
    reducer: {
        auth: "AuthReducer",

    }
})